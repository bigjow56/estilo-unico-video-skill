---
name: estilo-unico-4planos
description: Metodologia completa para produzir vídeos horizontais 16:9 (1920x1080, 30fps) com identidade própria em código (HyperFrames em 4 planos de profundidade) e personagem 3D cartoon opcional (Blender), partindo sempre da voz e validando em piloto de 10 segundos.
---

# Skill — Produção de Vídeos com Estilo Próprio (4 Planos em Código + 3D Opcional)

Esta skill define a arquitetura, a disciplina de direção de arte e o fluxo técnico para produzir vídeos animados em **16:9 (`1920x1080`, `30fps`)** sem depender de geradores de vídeo IA (Sora, Kling, Runway).

> **Personalização obrigatória:** Antes de iniciar um canal novo com esta skill, **substitua a seção "Identidade Visual do Projeto"** abaixo pela sua própria referência histórica, paleta de cores, tipografia, voz e personagem.

---

## 1. Fluxo Obrigatório (Voice-First)

Nunca comece pela imagem. Siga sempre esta ordem:

1. **Roteiro direto:** elimine saudações longas (*"fala galera, deixa o like"*). Abra na premissa e tensão principal nos primeiros 15–30 segundos.
2. **Narração masterizada:** gere ou grave a voz limpa normalizada em `-14 LUFS` (True Peak `-1 dB`). A duração do áudio define a duração exata do vídeo.
3. **Alinhamento palavra por palavra:** transcreva o áudio com Whisper para obter:
   - `words.json` (início/fim de cada palavra em segundos)
   - `voice_rms_30fps.json` (envelope de energia da voz a 30fps para micro-reações visuais)
   - `.srt` oficial para legendas fechadas no YouTube.
4. **Piloto de 10 segundos (trava obrigatória):** antes de codar e renderizar um vídeo longo, monte e renderize apenas os primeiros 10 segundos (em 720p draft) para validar leitura, proporção do personagem, paleta e ritmo. Cada ajuste aprovado vira uma nova regra fixa nesta skill.
5. **Renderização segmentada em 1080p:** para vídeos acima de 2 minutos, divida o código em segmentos de 40s–120s, renderize cada segmento no HyperFrames em `1920x1080 @ 30fps` e una o vídeo contínuo com o áudio master único no FFmpeg (`-c:a aac -b:a 192k -movflags +faststart`), garantindo zero estalos entre cortes.

---

## 2. Arquitetura Visual de 4 Planos (Diorama 3D em Canvas 2D)

Toda cena deve operar com uma câmera virtual única (`zoom`, `panX`, `panY`, `rotDeg`, `shakeX`, `shakeY`) aplicada a **4 planos com multiplicadores de profundidade diferentes** (`withDepthPlane`):

- **Plano Z=0 (`depth = 0.30–0.38`) — Fundo e Atmosfera:** paredes texturizadas, grão sutil de papel/película, feixes diagonais de luz e contraste claro/escuro.
- **Plano Z=1 (`depth = 0.65–0.75`) — Conteúdo Editorial:** quadros, cartazes, provas reais (prints, gráficos, trechos de código), diagramas e tipografia de impacto **passando atrás do apresentador**.
- **Plano Z=2 (`depth = 1.00`) — Personagem / Ator Principal:** mascote 2D ou sequências PNG transparentes renderizadas no Blender, sempre com sombra projetada compatível com o chão da cena.
- **Plano Z=3 (`depth = 1.35–1.55`) — Primeiro Plano (Parallax):** mesas, notebooks, molduras, vinheta e partículas sutis de poeira passando na frente da lente.

Quando a câmera executa um *whip-pan* rápido (chicotada lateral de ~0.22s com desaceleração exponencial) ou tremor curto de impacto (*camera shake*), os 4 planos se movem em velocidades distintas, criando profundidade real de diorama 3D.

---

## 3. Identidade Visual do Projeto (Personalize Aqui!)

Substitua os valores abaixo pelos escolhidos no **Prompt 1**:

- **Referência histórica principal:** *(ex.: pôsteres geométricos dos anos 50, xilogravura editorial, diagramas técnicos vintage, Bauhaus, Art Déco — nunca "estética de vídeo IA do YouTube")*
- **Alternância de fundos:** alternar um fundo **escuro profundo** (ex.: `#090A0F` / `#10212E`) com um fundo **claro editorial** (ex.: `#F4EDE0`) entre blocos de argumento para dar respiro visual.
- **Cores de destaque (máximo 2–3):** 1 cor primária de tensão/alerta + 1 cor de apoio/destaque técnico.
- **Tipografia:** 1 fonte display condensada para títulos de impacto + 1 fonte limpa de alta legibilidade para códigos, provas e subtítulos curtos.

---

## 4. Integração Opcional de Personagem 3D Cartoon (Blender + Contorno 2D)

Para vídeos horizontais longos em 16:9, um personagem 3D estilizado evita a rigidez de bonecos 2D estáticos:

1. **Resolução mínima dos sprites:** renderizar no mínimo em **`900x1200`** (24+ samples em EEVEE) com fundo transparente (`film_transparent = True`) e exibir no canvas 1080p em escala `<= 0.72` para manter nitidez total.
2. **Estética 2D no 3D:** usar sombreamento chapado/estilizado e aplicar um **contorno 2D de tinta escura (`2–3px`)** a partir do canal alfa dos PNGs renderizados, integrando o personagem 3D aos cenários 2D.
3. **Sem loops robóticos:**
   - Gestos pontuais (apontar, levantar a mão, apresentar) devem entrar uma vez e segurar a pose (`loop: false`) ou oscilar suavemente em **ping-pong (vai-e-volta)** nos quadros finais (`pingpong: true`, `loopStart..loopEnd`).
   - Cada gesto deve conversar com o elemento na tela (ex.: personagem olha para a mão enquanto um ícone flutua acima da palma; personagem digita atrás de um prop de notebook real; personagem cruza os braços e balança a cabeça ao reprovar um erro).
4. **Renderização segura no Blender:** ao renderizar dezenas de quadros via CLI headless, prefira **um processo do Blender por animação** (30–48 frames cada) com skip de frames já existentes para evitar crashes de memória.

---

## 5. Regras de Narrativa Visual

1. **Nunca repita o mesmo enquadramento seguido:** varie composição, lado do personagem, fundo claro/escuro e tipo de recurso visual a cada 4–12 segundos.
2. **Identidade clara por cena:** cada argumento ganha seu próprio espaço visual; mude o ritmo e o fundo quando mudar o capítulo ou a ideia.
3. **Funciona mesmo no mudo:** a tela deve mostrar provas reais (prints, código real, gráficos, comparações visuais e ações coerentes do personagem), não apenas palavras soltas.
4. **Sincronia na sílaba:** carimbos, alertas, cortes e efeitos sonoros (`whoosh`, `pop`, `impacto`, `alerta`) devem disparar no timestamp exato da palavra-chave em `words.json`.

---

## 6. Lista do que NUNCA Fazer (Anti-AI-Slop)

- **NUNCA** usar fundos azuis quadriculados genéricos ou gradientes neon clichês.
- **NUNCA** representar marcas, linguagens ou ferramentas com letras dentro de quadrados coloridos — desenhe ou importe os logos vetoriais/PNG reais.
- **NUNCA** colocar legenda corrida cobrindo o vídeo inteiro. Texto na tela existe apenas para títulos, termos-chave, números fortes e provas reais (as legendas completas vão no arquivo `.srt`).
- **NUNCA** deixar ícone, card ou texto sobrepondo o rosto do personagem ou encostando nas bordas do quadro (`margin >= 60px`).
- **NUNCA** usar imagem estática por mais de 2 segundos — toda cena precisa de micro-movimento de câmera, partículas, entradas com easing ou atuação do personagem.
- **NUNCA** entregar o render final sem rodar `hyperframes check --json` e inspecionar visualmente uma folha de contato (*contact sheet*) dos quadros renderizados.
