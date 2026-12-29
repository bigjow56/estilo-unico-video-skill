/**
 * TEMPLATE BASE — MOTOR DE CENA 4 PLANOS (1920x1080 @ 30fps)
 * Substitua a paleta, tipografia, shots e assets pelo seu próprio estilo visual.
 */
(() => {
  const W = 1920;
  const H = 1080;

  // 1. PERSONALIZE SUA PALETA AQUI
  const PALETTE = {
    darkBg: "#090A0F",
    lightBg: "#F4EDE0",
    accentPrimary: "#D93829",
    accentSecondary: "#E6A82E",
    ink: "#12151C",
    paperText: "#FAF6EC"
  };

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
  const easeOutBack = (x) => {
    const u = clamp(x, 0, 1), c1 = 1.6, c3 = c1 + 1;
    return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
  };

  // 2. CÂMERA EM 4 PLANOS DE PROFUNDIDADE
  function withDepthPlane(ctx, cam, depthMul, drawFn) {
    const {
      zoom = 1.0, panX = 0, panY = 0, rotDeg = 0,
      shakeX = 0, shakeY = 0, pivotX = W * 0.5, pivotY = H * 0.5
    } = cam || {};
    const zPlane = Math.max(0.6, 1.0 + (zoom - 1.0) * depthMul);
    ctx.save();
    ctx.translate(pivotX + shakeX * depthMul, pivotY + shakeY * depthMul);
    if (rotDeg) ctx.rotate((rotDeg * depthMul * Math.PI) / 180);
    ctx.scale(zPlane, zPlane);
    ctx.translate(-pivotX + panX * depthMul, -pivotY + panY * depthMul);
    drawFn();
    ctx.restore();
  }

  // 3. EXEMPLO DE PILOTO DE 10 SEGUNDOS (2 CENAS COM ALTERNÂNCIA ESCURO -> CLARO)
  const SHOTS = [
    { id: "cena_01_escuro", t0: 0.0, t1: 5.0 },
    { id: "cena_02_claro",  t0: 5.0, t1: 10.0 }
  ];

  function renderAt(t) {
    const canvas = document.getElementById("stage");
    const ctx = canvas.getContext("2d");
    const shot = SHOTS.find((s) => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];
    const lt = Math.max(0, t - shot.t0);
    const u = clamp(lt / Math.max(0.01, shot.t1 - shot.t0), 0, 1);

    const cam = {
      zoom: lerp(1.06, 1.0, easeOutCubic(u)),
      panX: lerp(-18, 18, u),
      panY: 0,
      rotDeg: 0
    };

    const isDark = shot.id === "cena_01_escuro";

    // PLANO Z=0 (depth 0.34): Fundo e luz
    ctx.fillStyle = isDark ? PALETTE.darkBg : PALETTE.lightBg;
    ctx.fillRect(0, 0, W, H);
    withDepthPlane(ctx, cam, 0.34, () => {
      ctx.fillStyle = isDark ? "rgba(217, 56, 41, 0.16)" : "rgba(18, 21, 28, 0.07)";
      ctx.beginPath();
      ctx.moveTo(W * 0.62, 0);
      ctx.lineTo(W * 0.88, 0);
      ctx.lineTo(W * 0.56, H);
      ctx.lineTo(W * 0.30, H);
      ctx.closePath();
      ctx.fill();
    });

    // PLANO Z=1 (depth 0.70): Tipografia / Cards editoriais
    withDepthPlane(ctx, cam, 0.70, () => {
      const sIn = easeOutBack(clamp(lt / 0.4, 0, 1));
      ctx.save();
      ctx.translate(W * 0.5, H * 0.46);
      ctx.scale(sIn, sIn);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "900 112px Impact, Arial Black, sans-serif";
      ctx.fillStyle = isDark ? PALETTE.paperText : PALETTE.ink;
      ctx.fillText(isDark ? "SEU ESTILO PRÓPRIO" : "PILOTO DE 10 SEGUNDOS", 0, -24);

      ctx.font = "700 38px 'Segoe UI', Arial, sans-serif";
      ctx.fillStyle = PALETTE.accentPrimary;
      ctx.fillText(isDark ? "4 PLANOS DE PROFUNDIDADE EM CÓDIGO" : "TROQUE VISUAL • HISTÓRIA • SOM", 0, 62);
      ctx.restore();
    });

    // PLANO Z=2 (depth 1.00): Aqui entra seu personagem 2D ou sequência PNG 3D do Blender

    // PLANO Z=3 (depth 1.45): Moldura / Primeiro plano sutil
    withDepthPlane(ctx, cam, 1.45, () => {
      ctx.fillStyle = isDark ? "rgba(230, 168, 46, 0.85)" : "rgba(18, 21, 28, 0.85)";
      ctx.fillRect(0, H - 16, W, 16);
    });
  }

  // Conecta ao motor do HyperFrames
  window.__hf = window.__hf || {};
  window.__hf.buildReady = window.__hf.buildReady || {};
  window.__hf.buildReady["template-4planos"] = Promise.resolve().then(() => renderAt(0));
  window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
})();
