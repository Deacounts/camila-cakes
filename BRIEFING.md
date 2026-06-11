# Briefing — Site Camila Cakes Ateliê e Confeitaria

> Site institucional de página única para confeitaria artesanal em Campinas/SP.
> Cliente real. Domínio: `camilacakesatelie.bluzcreates.com.br`.
> Stack: HTML/CSS/JS vanilla, sem build, sem dependências (padrão Bluz Labs).
> Produzido por Bluz Creates.

---

## 1. O negócio

**Camila Cakes Ateliê e Confeitaria** — confeitaria artesanal em Campinas/SP.
Faz bolos personalizados (temáticos, festas de aniversário, mesversário) e
docinhos/brigadeiros gourmet sob encomenda. Público: famílias, mães organizando
festas infantis, eventos. Atendimento por encomenda com retirada no ateliê.

**O único trabalho que o site precisa fazer:** mostrar a qualidade dos doces e
levar a cliente a encomendar pelo WhatsApp com o menor atrito possível.

- **Endereço:** Rua Yeda Mundt Atencia, 34 — Campinas, SP
- **WhatsApp:** +55 19 99631-1217
- **Horário:** 09h às 18h, todos os dias
- **Instagram:** https://www.instagram.com/camilacakesatelie/

---

## 2. Design system

A identidade vem da logo existente: script azul-celeste + bolinho rosa/azul com
coração, sobre "ATELIÊ E CONFEITARIA". Paleta leve, doce, feminina — o oposto do
preto/dourado que usamos na Dêlha. Não copiar aquela direção.

### Cores

```
--celeste:      #4FB8E0   /* azul da logo — cor primária, acentos, links */
--celeste-claro:#8FD4EE   /* hover, fundos suaves */
--rosa:         #EC5E88   /* rosa-pink do coração — CTA, destaques */
--rosa-escuro:  #D84372   /* hover do CTA */
--cinza:        #5A5A5A   /* texto secundário, "cakes" da logo */
--carvao:       #2E2A2B   /* texto principal (não usar preto puro) */
--creme:        #FBF7F4   /* fundo da página (off-white quente, não branco puro) */
--branco:       #FFFFFF   /* cards, superfícies elevadas */
```

Regra de uso: fundo creme na página, cards brancos. Celeste é a cor de marca
(títulos de seção, detalhes). Rosa é reservado para AÇÃO — o botão de WhatsApp e
no máximo um ou dois destaques. Não espalhar rosa por tudo, senão perde a força.

### Tipografia

- **Display:** Fraunces (já usado na Bluz; tem um toque caloroso/editorial que
  combina com artesanal sem ser infantil). Pesos 400 e 600. Usar com `opsz` alto
  nos títulos grandes.
- **Corpo:** Inter, pesos 400 e 500.
- Carregar via Google Fonts com `&display=swap`.
- NÃO usar fonte manuscrita/script no corpo do site. A logo já carrega o tom
  manuscrito; repetir isso no texto deixa amador e ilegível. O contraste
  (logo script + site Fraunces/Inter limpo) é o que dá ar profissional.

### Sensação geral

Limpo, arejado, com bastante respiro (whitespace generoso). Cards com cantos
arredondados suaves (`border-radius: 16px`), sombras leves e difusas (nada de
sombra dura). Fotos dos doces são as protagonistas — o design é a moldura, não o
quadro.

---

## 3. Assets disponíveis

Já organizados em `assets/img/`. Todos são JPEG (~906×900 quadrados, exceto a
família que é retrato e a logo que é 1280×720).

```
assets/img/
├── brand/
│   └── logo.jpg                       (logo Camila Cakes — fundo branco)
├── bolos/
│   ├── bolo-harry-potter.jpg          (bolo temático Harry Potter, "João 12 anos")
│   ├── bolo-kitkat-morango.jpg        (bolo Kit Kat com morangos e brigadeiros)
│   ├── bolo-toy-story.jpg             (bolo Toy Story / Buzz, "Lucca 9")
│   ├── bolo-moana.jpg                 (bolo Moana, "Maria Júlia 3 anos")
│   ├── bolo-corinthians.jpg           (bolo Corinthians, "Miguel 8 meses")
│   └── bolo-borboletas.jpg            (bolo rosa com borboletas, "Happy Birthday")
├── docinhos/
│   ├── brigadeiros-tradicionais.jpg   (brigadeiro preto + branco)
│   ├── brigadeiros-sortidos.jpg       (brigadeiros sortidos, beijinho, ninho)
│   ├── brigadeiros-amendoim.jpg       (brigadeiros com amendoim/crocante)
│   └── brigadeiros-dourados.jpg       (brigadeiros dourados/metalizados — lindos)
└── sobre/
    └── familia-camila.jpg             (foto da família — usar na seção Sobre)
```

**Pendência de asset (tarefa da Bia, não bloqueia o build):** exportar do Canva
uma versão da logo com FUNDO TRANSPARENTE (.png real). A atual tem fundo branco
sólido, o que limita o uso sobre fundo colorido no header. Por ora o build usa a
logo com fundo branco; trocar depois é só substituir o arquivo.

---

## 4. Arquitetura — página única (single-page)

Uma página com scroll e navegação por âncora. Header fixo com links que rolam
suave até cada seção. Justificativa: negócio simples, maioria acessa por celular,
scroll é mais natural que troca de página, carrega rápido, fácil de manter.

```
┌─────────────────────────────────────────┐
│ HEADER fixo                              │
│ [logo]        Início · Encomendas ·      │
│               Sobre · Localização        │
│                      [WhatsApp ↗]        │  ← CTA sempre visível
├─────────────────────────────────────────┤
│ HERO (#inicio)                           │
│   Nome / frase de impacto                │
│   foto de destaque de um bolo            │
│   [Encomendar pelo WhatsApp]             │
├─────────────────────────────────────────┤
│ ENCOMENDAS (#encomendas)                 │
│   Eyebrow + título                       │
│   ── Bolos personalizados ──             │
│   grid de 6 fotos de bolos               │
│   ── Docinhos & brigadeiros ──           │
│   grid de 4 fotos de docinhos            │
│   [Fazer minha encomenda → WhatsApp]     │
├─────────────────────────────────────────┤
│ SOBRE (#sobre)                           │
│   foto família  |  texto "quem faz"      │
├─────────────────────────────────────────┤
│ LOCALIZAÇÃO (#localizacao)               │
│   mapa embed  |  endereço + horário      │
│                  [Como chegar ↗]         │
├─────────────────────────────────────────┤
│ FOOTER                                   │
│   logo · Instagram · WhatsApp            │
│   "Site por Bluz Creates"                │
└─────────────────────────────────────────┘
```

### Seção a seção

**HERO** — Abre com uma foto forte (sugestão: `bolo-borboletas.jpg`, que é
elegante e neutro, ou os `brigadeiros-dourados`). Headline curta. Algo como:
"Bolos e doces artesanais, feitos pra adoçar o seu dia" — ajustar com a Camila.
Botão primário rosa: "Encomendar pelo WhatsApp". Não inventar slogan que ela não
aprovou; deixar placeholder claro pra ela revisar.

**ENCOMENDAS** — O coração do site. Dois blocos:
- *Bolos personalizados*: grid responsivo com as 6 fotos de bolos. 3 colunas no
  desktop, 2 no tablet, 1 no celular. Cada card: foto + legenda curta do tema
  (ex: "Bolo temático · Harry Potter"). Hover suave (leve zoom na foto + sombra).
- *Docinhos & brigadeiros*: mesmo padrão de grid, 4 fotos.
- Ao fim da seção, CTA: "Fazer minha encomenda" → WhatsApp.
- Cada foto pode abrir em lightbox simples (ampliar ao clicar) — opcional, só se
  não complicar. Se for fazer, fazer acessível (fecha no ESC, foco no overlay).

**SOBRE** — Foto da família à esquerda, texto à direita (empilha no mobile).
Texto curto e humano sobre a Camila e o ateliê. PLACEHOLDER — Camila precisa
escrever/aprovar a história real. NÃO inventar biografia, prêmios, anos de
experiência ou qualquer fato. Deixar texto-modelo entre marcadores
`[REVISAR COM A CAMILA]`.

**LOCALIZAÇÃO** — Mapa do Google Maps embedado (iframe) centrado no endereço.
Ao lado: endereço completo, horário (09h–18h, todos os dias), botão "Como chegar"
que abre o Google Maps com o endereço. Telefone/WhatsApp clicável.

**FOOTER** — Logo pequena, link Instagram (@camilacakesatelie), WhatsApp, e a
assinatura discreta "Site desenvolvido por Bluz Creates" linkando pra
bluzcreates.com.br.

---

## 5. WhatsApp — detalhe importante

Todos os botões de encomenda usam link `wa.me` com mensagem pré-preenchida:

```
https://wa.me/5519996311217?text=<mensagem url-encoded>
```

Número limpo: `5519996311217` (sem +, espaços ou traços).

Mensagens sugeridas por contexto (url-encode no código):
- Hero / geral: "Olá! Vim pelo site e gostaria de fazer uma encomenda 🩵"
- Bolos: "Olá! Vim pelo site e queria encomendar um bolo personalizado 🎂"
- Docinhos: "Olá! Vim pelo site e queria encomendar docinhos/brigadeiros 🍫"

Todos os links de WhatsApp abrem em nova aba (`target="_blank"
rel="noopener"`).

---

## 6. Qualidade — piso obrigatório

- **Responsivo** até 360px de largura (muita cliente em celular simples).
- **Mobile-first**: header vira menu compacto; grids empilham.
- **Acessibilidade**: foco de teclado visível, `alt` descritivo em toda imagem,
  contraste AA, `prefers-reduced-motion` respeitado (corta animações).
- **Performance**: imagens com `loading="lazy"` (menos a do hero), `width`/
  `height` definidos pra evitar layout shift.
- **SEO básico**: `<title>`, meta description, Open Graph (título, descrição,
  imagem) pra ficar bonito quando compartilhar o link no WhatsApp.
- **Favicon** a partir da logo.

---

## 7. Anti-alucinação (lição da Bluz)

NÃO inventar nada que não esteja neste briefing:
- Sem preços (ela não passou tabela).
- Sem anos de experiência, número de clientes, prêmios, depoimentos fictícios.
- Sem nomes de pessoas além de "Camila".
- Sem horários diferentes do informado (09h–18h, todos os dias).
- Todo texto de marketing que não veio da Camila entra como placeholder marcado
  `[REVISAR COM A CAMILA]` pra ela aprovar antes de publicar.

---

## 8. Checklist de build (passo a passo p/ Claude Code)

Cada passo é um commit. Jota revisa e testa local antes de aprovar o próximo.

1. **Scaffold + design system** — `index.html`, `style.css`, `script.js`.
   Definir todas as CSS custom properties (cores, fontes, espaçamentos, radius,
   sombras). Importar Google Fonts. Reset básico. Nada visual ainda além do
   sistema de tokens.
2. **Header fixo + navegação** — logo, links âncora com scroll suave, CTA
   WhatsApp. Menu mobile (hambúrguer). Testar sticky e scroll-spy se trivial.
3. **Hero** — layout, headline placeholder, foto de destaque, CTA primário.
4. **Encomendas — bolos** — grid responsivo das 6 fotos com legendas e hover.
5. **Encomendas — docinhos** — grid das 4 fotos, mesmo padrão + CTA da seção.
6. **(Opcional) Lightbox** — ampliar foto ao clicar, acessível. Só se limpo.
7. **Sobre** — foto família + texto placeholder marcado.
8. **Localização** — mapa embed + endereço + horário + "Como chegar".
9. **Footer** — logo, Instagram, WhatsApp, assinatura Bluz Creates.
10. **Polimento** — SEO/OG, favicon, lazy-loading, reduced-motion, revisão
    mobile a 360px, foco de teclado, checagem de contraste. Remover um exagero
    (regra da Chanel: tirar um acessório).

---

## 9. Deploy

- Repo: novo, dentro do padrão Bluz (provavelmente `Deacounts/camila-cakes` ou
  pasta no `bluz-labs`). Definir antes do passo 1.
- Vercel + subdomínio `camilacakesatelie.bluzcreates.com.br` via CNAME no
  registro.br (mesmo procedimento do `labs`).
- `vercel.json` se precisar de trailingSlash/redirect.
