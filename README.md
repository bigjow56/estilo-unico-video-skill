# Estilo Único em Código + 3D — Skill Pública (Zero AI Slop)

Uma **Skill** limpa, reutilizável e sem arquivos pessoais para criar vídeos animados com identidade própria usando **agentes de código** (Google Antigravity, Claude Code, OpenAI Codex), **HyperFrames** (vídeo em código 16:9 1080p) e opcionalmente um **personagem 3D cartoon no Blender** — sem depender de créditos de geradores de vídeo IA (Sora, Kling, Runway).

> **Regra de ouro ao usar esta Skill:**  
> **Mantenha o método e troque 3 coisas:** o **visual** (referência histórica, paleta e tipografia), o **tipo de história** (nicho e roteiro) e o **som** (voz e trilha/SFX). Rodar tudo igual apenas cria uma cópia.

---

## O que vem neste repositório

```text
Skill_Publica_GitHub/
├── README.md                            # Este guia rápido
├── SKILL.md                             # Manual principal que o agente lê antes de criar cada vídeo
├── prompts/
│   ├── PROMPT_1_ESTILO.txt              # Prompt para encontrar referências fora do YouTube
│   └── PROMPT_2_SKILL.txt               # Prompt para transformar o seu estilo em regras fixas
└── templates/
    ├── hyperframes.json                 # Configuração base 1920x1080 @ 30fps
    ├── index.html                       # Canvas fullscreen conectado ao motor
    └── engine_4planes_template.js       # Esqueleto de cena em 4 planos de profundidade + câmera
```

---

## Como usar com seu agente de IA

1. **Descubra o seu visual fora do YouTube:** abra o seu agente de código e cole o [`prompts/PROMPT_1_ESTILO.txt`](./prompts/PROMPT_1_ESTILO.txt). Recuse qualquer clichê (3D escuro genérico, neon, cyberpunk batido) até achar uma referência histórica forte.
2. **Trave o sistema visual em uma Skill:** depois de definir paleta, tipografia, textura, ritmo e proibições, cole o [`prompts/PROMPT_2_SKILL.txt`](./prompts/PROMPT_2_SKILL.txt) ou adapte o [`SKILL.md`](./SKILL.md) deste repositório.
3. **Instale a Skill no seu agente:** copie `SKILL.md` para a pasta de skills do seu agente (ex.: `.agents/skills/meu-estilo/SKILL.md` ou `.claude/skills/meu-estilo/SKILL.md`).
4. **Comece sempre pela voz (Voice-First):**
   - Feche o roteiro primeiro.
   - Grave ou gere a narração limpa (`-14 LUFS`, True Peak `-1 dB`).
   - Transcreva com timestamps por palavra (ex.: `whisper.cpp` local ou `faster-whisper`) para gerar `words.json` e `.srt`.
5. **Faça o Piloto de 10 segundos antes do vídeo inteiro:** nunca renderize 8 minutos de primeira. Valide enquadramento, leitura, ritmo e personagem em 10 segundos e transforme cada correção em regra permanente no seu `SKILL.md`.

---

## Pré-requisitos recomendados

- **Node.js 20+** (para rodar o [HyperFrames](https://github.com/heygen-com/hyperframes) via `npx`)
- **FFmpeg / FFprobe** no PATH
- **Python 3.10+** (opcional, para automação de áudio, alinhamento e contorno 2D em sprites)
- **Whisper** (`whisper.cpp` com Vulkan/CUDA/Metal ou `faster-whisper`) para timestamps palavra por palavra
- **Blender 4.x / 5.x** (opcional, caso queira misturar cenários 2D em código com um personagem 3D cartoon renderizado com fundo transparente)

---

## Licença

MIT — use, adapte, modifique e crie um visual que seja **100% seu**.
