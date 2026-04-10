# Design System — Caminhão
**Versão:** 1.0.0
**Data:** Abril 2026
**Mantido por:** Studio Login

> Documentação técnica exaustiva de tokens de design, componentes e diretrizes estruturais para implementação front-end com máxima fidelidade. Baseado nas cores de marca `#060136` e `#faeb37`, fonte Trueno.

---

## Índice

1. [Tokens de Cores (Paleta Semântica)](#1-tokens-de-cores-paleta-semântica)
2. [Tipografia (Escala Tipográfica)](#2-tipografia-escala-tipográfica)
3. [Espaçamento, Layout e Grid](#3-espaçamento-layout-e-grid)
4. [Sombras, Bordas e Efeitos](#4-sombras-bordas-e-efeitos)
5. [Padrão de Componentes](#5-padrão-de-componentes)
6. [Diretrizes Estruturais de Página](#6-diretrizes-estruturais-de-página)

---

## 1. Tokens de Cores (Paleta Semântica)

### Paleta Base de Marca

| Token                  | Nome            | Hex       | RGB                 | HSL                  |
|------------------------|-----------------|-----------|---------------------|----------------------|
| `--color-brand-navy`   | Navy Deep       | `#060136` | `rgb(6, 1, 54)`     | `hsl(243, 96%, 11%)` |
| `--color-brand-yellow` | Electric Yellow | `#faeb37` | `rgb(250, 235, 55)` | `hsl(55, 95%, 60%)`  |

### Paleta Semântica Completa (CSS Custom Properties)

```css
:root {
  /* ─── BRAND ─── */
  --color-brand-navy:        #060136;
  --color-brand-yellow:      #faeb37;

  /* ─── PRIMARY ─── */
  --color-primary:           #060136;   /* Azul-marinho profundo — cor âncora da marca */
  --color-primary-hover:     #0a0260;   /* Versão levemente mais clara para hover */
  --color-primary-active:    #030124;   /* Versão mais escura para estado ativo/pressionado */
  --color-primary-disabled:  #3d3a6e;   /* Versão dessaturada para disabled */
  --color-primary-subtle:    #0d0570;   /* Uso em gradientes e overlays suaves */

  /* ─── SECONDARY / ACCENT ─── */
  --color-secondary:         #faeb37;   /* Amarelo elétrico — destaque, CTAs, destaques */
  --color-secondary-hover:   #f5e000;   /* Amarelo mais intenso para hover */
  --color-secondary-active:  #dcc900;   /* Amarelo escurecido para active */
  --color-secondary-disabled:#f5e87a;   /* Amarelo dessaturado/desbotado */
  --color-secondary-subtle:  #fef9c3;   /* Versão ultra-leve para backgrounds de alerta suave */

  /* ─── BACKGROUND ─── */
  --color-bg-base:           #060136;   /* Background principal — dark navy */
  --color-bg-section-alt:    #080246;   /* Seções alternadas — navy ligeiramente mais claro */
  --color-bg-section-dark:   #030124;   /* Seções de máximo contraste */
  --color-bg-light:          #f5f4ff;   /* Background de seções claras (inversão de paleta) */
  --color-bg-white:          #ffffff;   /* Branco puro — modais, cards em fundo claro */

  /* ─── SURFACE ─── */
  --color-surface-01:        #0d0a4a;   /* Cards, painéis — nível 1 de elevação */
  --color-surface-02:        #151060;   /* Cards com mais destaque — nível 2 */
  --color-surface-03:        #1e1870;   /* Dropdown, tooltips — nível 3 */
  --color-surface-overlay:   rgba(6, 1, 54, 0.85);  /* Overlay para modais e drawers */
  --color-surface-glass:     rgba(255, 255, 255, 0.05); /* Glassmorphism sutil */

  /* ─── TEXT ─── */
  --color-text-primary:      #ffffff;   /* Texto principal sobre fundos escuros */
  --color-text-secondary:    #c5c3e0;   /* Texto secundário / subtítulos */
  --color-text-muted:        #7b79a8;   /* Texto auxiliar, placeholders, legendas */
  --color-text-disabled:     #4a4878;   /* Texto desabilitado */
  --color-text-inverse:      #060136;   /* Texto sobre fundos amarelos/claros */
  --color-text-accent:       #faeb37;   /* Texto em destaque / highlights */
  --color-text-on-light:     #060136;   /* Texto principal em seções com fundo claro */
  --color-text-muted-light:  #4a4878;   /* Texto secundário em seções com fundo claro */

  /* ─── BORDER ─── */
  --color-border-default:    rgba(255, 255, 255, 0.10); /* Borda padrão em contexto dark */
  --color-border-subtle:     rgba(255, 255, 255, 0.06); /* Borda muito sutil */
  --color-border-strong:     rgba(255, 255, 255, 0.20); /* Borda com mais ênfase */
  --color-border-accent:     #faeb37;                   /* Borda de destaque / foco */
  --color-border-light:      rgba(6, 1, 54, 0.15);      /* Borda em contexto light */

  /* ─── FEEDBACK / STATUS ─── */
  --color-success:           #22c55e;   /* Verde — sucesso, confirmação */
  --color-success-subtle:    rgba(34, 197, 94, 0.12);
  --color-warning:           #faeb37;   /* Amarelo de marca — warnings (reutilizando accent) */
  --color-warning-subtle:    rgba(250, 235, 55, 0.12);
  --color-error:             #ef4444;   /* Vermelho — erros, alertas críticos */
  --color-error-subtle:      rgba(239, 68, 68, 0.12);
  --color-info:              #3b82f6;   /* Azul info — notificações neutras */
  --color-info-subtle:       rgba(59, 130, 246, 0.12);

  /* ─── GRADIENTS ─── */
  --gradient-brand-vertical:   linear-gradient(180deg, #0d0570 0%, #060136 100%);
  --gradient-brand-diagonal:   linear-gradient(135deg, #0d0570 0%, #060136 60%, #030124 100%);
  --gradient-accent-glow:      linear-gradient(135deg, #faeb37 0%, #f5e000 100%);
  --gradient-hero-overlay:     linear-gradient(180deg, rgba(6,1,54,0) 0%, rgba(6,1,54,0.95) 100%);
  --gradient-card-shine:       linear-gradient(135deg, rgba(250,235,55,0.08) 0%, transparent 60%);
  --gradient-text-accent:      linear-gradient(90deg, #faeb37 0%, #f5e000 100%);
}
```

### Guia de Uso Semântico

| Elemento                       | Token recomendado                          |
|--------------------------------|--------------------------------------------|
| Fundo da página                | `--color-bg-base`                          |
| Cards e painéis                | `--color-surface-01`                       |
| Botão primário                 | `--color-secondary` (texto: `--color-text-inverse`) |
| Botão secundário               | `--color-primary` com borda `--color-border-strong` |
| Links em destaque              | `--color-text-accent`                      |
| Label de formulário            | `--color-text-secondary`                   |
| Placeholder                    | `--color-text-muted`                       |
| Borda de input focus           | `--color-border-accent`                    |
| Badge de status ativo          | `--color-success`                          |
| Badge de destaque/novo         | `--color-secondary`                        |

---

## 2. Tipografia (Escala Tipográfica)

### Família de Fontes

```css
:root {
  --font-primary:   'Trueno', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  --font-secondary: 'Trueno', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  --font-mono:      'JetBrains Mono', 'Fira Code', Consolas, monospace;
}
```

> **Nota de implementação:** A fonte Trueno é uma typeface geométrica sans-serif licenciada. Importar via `@font-face` com os arquivos `.woff2` e `.woff` hospedados localmente. Não está disponível em Google Fonts. Carregar ao menos os pesos: 300, 400, 600, 700, 800.

```css
/* Exemplo de declaração @font-face */
@font-face {
  font-family: 'Trueno';
  src: url('/fonts/TruenoRg.woff2') format('woff2'),
       url('/fonts/TruenoRg.woff') format('woff');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Trueno';
  src: url('/fonts/TruenoSBd.woff2') format('woff2'),
       url('/fonts/TruenoSBd.woff') format('woff');
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Trueno';
  src: url('/fonts/TruenoBd.woff2') format('woff2'),
       url('/fonts/TruenoBd.woff') format('woff');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Trueno';
  src: url('/fonts/TruenoExBd.woff2') format('woff2'),
       url('/fonts/TruenoExBd.woff') format('woff');
  font-weight: 800;
  font-style: normal;
  font-display: swap;
}
```

### Pesos Disponíveis

| Token                        | Valor | Uso                                      |
|------------------------------|-------|------------------------------------------|
| `--font-weight-light`        | 300   | Textos longos, subtítulos delicados      |
| `--font-weight-regular`      | 400   | Body text, parágrafos, labels            |
| `--font-weight-semibold`     | 600   | Destaques em texto corrido, subtítulos   |
| `--font-weight-bold`         | 700   | Títulos de seção, botões, headings       |
| `--font-weight-extrabold`    | 800   | Display headlines, hero title            |

### Escala Tipográfica

```css
:root {
  /* ─── TAMANHOS ─── */
  --text-xs:    0.75rem;    /* 12px — Legendas, metadados, labels tiny */
  --text-sm:    0.875rem;   /* 14px — Small body, labels de form, badges */
  --text-base:  1rem;       /* 16px — Body text padrão */
  --text-md:    1.125rem;   /* 18px — Body destacado, intro paragraphs */
  --text-lg:    1.25rem;    /* 20px — Subtítulos, lead text */
  --text-xl:    1.5rem;     /* 24px — H5, cards titles */
  --text-2xl:   1.875rem;   /* 30px — H4, section subtitles */
  --text-3xl:   2.25rem;    /* 36px — H3 */
  --text-4xl:   3rem;       /* 48px — H2 */
  --text-5xl:   3.75rem;    /* 60px — H1 */
  --text-6xl:   4.5rem;     /* 72px — Display / Hero title */
  --text-7xl:   6rem;       /* 96px — Super display / Hero XL */

  /* ─── LINE HEIGHTS ─── */
  --leading-none:    1;       /* Display muito comprimido */
  --leading-tight:   1.15;    /* Headings grandes */
  --leading-snug:    1.3;     /* Subtítulos e headings menores */
  --leading-normal:  1.5;     /* Body text padrão */
  --leading-relaxed: 1.65;    /* Parágrafos longos, leitura confortável */
  --leading-loose:   1.8;     /* Textos auxiliares, disclaimers */

  /* ─── LETTER SPACING ─── */
  --tracking-tighter: -0.04em;   /* Display gigante, muito condensado */
  --tracking-tight:   -0.02em;   /* H1, H2 */
  --tracking-normal:  0em;       /* Body padrão */
  --tracking-wide:    0.04em;    /* Labels, badges, overlines */
  --tracking-wider:   0.08em;    /* OVERLINES ALL-CAPS, categorias */
  --tracking-widest:  0.15em;    /* UPPERCASE SMALL — etiquetas de seção */
}
```

### Definição dos Níveis de Heading

| Nível  | Tamanho (rem) | Peso | Line Height         | Letter Spacing      | Uso                          |
|--------|---------------|------|---------------------|---------------------|------------------------------|
| `h1`   | 4.5rem (72px) | 800  | `--leading-tight`   | `--tracking-tight`  | Hero principal               |
| `h2`   | 3rem (48px)   | 700  | `--leading-tight`   | `--tracking-tight`  | Títulos de seção             |
| `h3`   | 2.25rem (36px)| 700  | `--leading-snug`    | `--tracking-tight`  | Subtítulos de seção          |
| `h4`   | 1.875rem (30px)| 700 | `--leading-snug`    | `--tracking-normal` | Títulos de card/bloco        |
| `h5`   | 1.5rem (24px) | 600  | `--leading-snug`    | `--tracking-normal` | Títulos menores              |
| `h6`   | 1.125rem (18px)| 600 | `--leading-normal`  | `--tracking-wide`   | Labels e rótulos             |

### Definição de Estilos de Texto

| Estilo           | Tamanho      | Peso | Line Height           | Letter Spacing        |
|------------------|--------------|------|-----------------------|-----------------------|
| `body-lg`        | 1.125rem     | 400  | `--leading-relaxed`   | `--tracking-normal`   |
| `body`           | 1rem         | 400  | `--leading-normal`    | `--tracking-normal`   |
| `body-sm`        | 0.875rem     | 400  | `--leading-normal`    | `--tracking-normal`   |
| `label`          | 0.875rem     | 600  | `--leading-none`      | `--tracking-wide`     |
| `label-sm`       | 0.75rem      | 600  | `--leading-none`      | `--tracking-wider`    |
| `overline`       | 0.75rem      | 700  | `--leading-none`      | `--tracking-widest`   |
| `caption`        | 0.75rem      | 400  | `--leading-relaxed`   | `--tracking-normal`   |
| `display-xl`     | 6rem         | 800  | `--leading-none`      | `--tracking-tighter`  |
| `display`        | 4.5rem       | 800  | `--leading-tight`     | `--tracking-tight`    |

### CSS Classes de Tipografia

```css
/* Overline — etiqueta de seção */
.overline {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-bold);
  line-height: var(--leading-none);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--color-secondary);
}

/* Display — hero headline */
.display-xl {
  font-family: var(--font-primary);
  font-size: var(--text-7xl);
  font-weight: var(--font-weight-extrabold);
  line-height: var(--leading-none);
  letter-spacing: var(--tracking-tighter);
}

/* H1 padrão */
h1, .h1 {
  font-family: var(--font-primary);
  font-size: var(--text-6xl);
  font-weight: var(--font-weight-extrabold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
}
```

### Escala Responsiva de Tipografia (Mobile → Desktop)

| Elemento  | Mobile (< 768px) | Tablet (768–1024px) | Desktop (> 1024px) |
|-----------|------------------|---------------------|--------------------|
| Display   | 3rem (48px)      | 4.5rem (72px)       | 6rem (96px)        |
| H1        | 2.25rem (36px)   | 3rem (48px)         | 4.5rem (72px)      |
| H2        | 1.875rem (30px)  | 2.25rem (36px)      | 3rem (48px)        |
| H3        | 1.5rem (24px)    | 1.875rem (30px)     | 2.25rem (36px)     |
| H4        | 1.25rem (20px)   | 1.5rem (24px)       | 1.875rem (30px)    |
| Body      | 1rem (16px)      | 1rem (16px)         | 1.125rem (18px)    |

---

## 3. Espaçamento, Layout e Grid

### Sistema de Espaçamento Base (Escala 8px)

```css
:root {
  --space-0:    0px;
  --space-1:    4px;      /* 0.25rem — micro gap */
  --space-2:    8px;      /* 0.5rem  — gap interno mínimo */
  --space-3:    12px;     /* 0.75rem */
  --space-4:    16px;     /* 1rem    — gap base */
  --space-5:    20px;     /* 1.25rem */
  --space-6:    24px;     /* 1.5rem  — padding interno de cards */
  --space-8:    32px;     /* 2rem    — gap entre elementos */
  --space-10:   40px;     /* 2.5rem  */
  --space-12:   48px;     /* 3rem    — padding de seção (mobile) */
  --space-16:   64px;     /* 4rem    — espaçamento entre seções */
  --space-20:   80px;     /* 5rem    — padding de seção (tablet) */
  --space-24:   96px;     /* 6rem    — padding de seção (desktop) */
  --space-32:   128px;    /* 8rem    — grandes separações */
  --space-40:   160px;    /* 10rem   — hero padding top */
  --space-48:   192px;    /* 12rem   — hero espaçamento XL */
}
```

### Grid System

```css
:root {
  --grid-columns:         12;
  --grid-gutter:          24px;     /* gap entre colunas */
  --grid-margin-mobile:   16px;     /* padding lateral no mobile */
  --grid-margin-tablet:   32px;     /* padding lateral no tablet */
  --grid-margin-desktop:  80px;     /* padding lateral no desktop padrão */
  --grid-max-width:       1280px;   /* largura máxima do container */
  --grid-max-width-wide:  1440px;   /* containers de full-bleed sections */
}

/* Container padrão */
.container {
  width: 100%;
  max-width: var(--grid-max-width);
  margin-inline: auto;
  padding-inline: var(--grid-margin-mobile);
}

@media (min-width: 768px) {
  .container {
    padding-inline: var(--grid-margin-tablet);
  }
}

@media (min-width: 1024px) {
  .container {
    padding-inline: var(--grid-margin-desktop);
  }
}

/* Grid base */
.grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-columns), 1fr);
  gap: var(--grid-gutter);
}
```

### Breakpoints

```css
/* Mobile First */
:root {
  --bp-xs:   375px;    /* Smartphones pequenos */
  --bp-sm:   480px;    /* Smartphones grandes */
  --bp-md:   768px;    /* Tablets portrait */
  --bp-lg:   1024px;   /* Tablets landscape / Laptops menores */
  --bp-xl:   1280px;   /* Desktops */
  --bp-2xl:  1440px;   /* Desktops largos */
  --bp-3xl:  1920px;   /* Full HD / Widescreen */
}

/* Uso em media queries */
/* @media (min-width: 375px)  { ... }  — XS */
/* @media (min-width: 480px)  { ... }  — SM */
/* @media (min-width: 768px)  { ... }  — MD  */
/* @media (min-width: 1024px) { ... }  — LG  */
/* @media (min-width: 1280px) { ... }  — XL  */
/* @media (min-width: 1440px) { ... }  — 2XL */
```

### Padrões de Colunas por Contexto

| Contexto                          | Mobile (< 768px) | Tablet (768–1024px) | Desktop (> 1024px) |
|-----------------------------------|------------------|---------------------|--------------------|
| Cards de serviços                 | 1 coluna         | 2 colunas           | 3 ou 4 colunas     |
| Cards de depoimentos              | 1 coluna         | 2 colunas           | 3 colunas          |
| Seção de números/stats            | 2 colunas        | 4 colunas           | 4 colunas          |
| Hero (texto + imagem)             | Stack vertical   | 60/40 split         | 50/50 ou 60/40     |
| Formulário de contato             | 1 coluna         | 1 coluna            | 2 colunas (form+info) |
| Lista de features                 | 1 coluna         | 2 colunas           | 3 colunas          |
| Footer                            | 1 coluna         | 2 colunas           | 4 colunas          |

### Espaçamento entre Seções de Página

```css
/* Padding padrão de seção */
.section {
  padding-block: var(--space-16);           /* 64px mobile */
}

@media (min-width: 768px) {
  .section {
    padding-block: var(--space-20);         /* 80px tablet */
  }
}

@media (min-width: 1024px) {
  .section {
    padding-block: var(--space-24);         /* 96px desktop */
  }
}

/* Seção Hero — maior respiro */
.section-hero {
  padding-block-start: var(--space-40);     /* 160px top */
  padding-block-end: var(--space-24);
}
```

---

## 4. Sombras, Bordas e Efeitos (Fundação Visual)

### Border Radius

```css
:root {
  --radius-none:  0px;
  --radius-xs:    2px;
  --radius-sm:    4px;
  --radius-md:    8px;
  --radius-lg:    12px;
  --radius-xl:    16px;
  --radius-2xl:   24px;
  --radius-3xl:   32px;
  --radius-pill:  9999px;   /* Botões pílula, badges, tags */
  --radius-full:  50%;      /* Avatares, elementos circulares */
}
```

#### Guia de Aplicação de Border Radius

| Componente                   | Token                   |
|------------------------------|-------------------------|
| Botão padrão                 | `--radius-md` (8px)     |
| Botão pill / CTA hero        | `--radius-pill`         |
| Card padrão                  | `--radius-xl` (16px)    |
| Card de destaque             | `--radius-2xl` (24px)   |
| Input / Campo de formulário  | `--radius-md` (8px)     |
| Badge / Tag                  | `--radius-pill`         |
| Tooltip                      | `--radius-sm` (4px)     |
| Modal / Dialog               | `--radius-2xl` (24px)   |
| Avatar                       | `--radius-full`         |
| Imagens internas de cards    | `--radius-lg` (12px)    |
| Notificações / Toast         | `--radius-lg` (12px)    |
| Seção full-bleed             | `--radius-none`         |

### Box Shadows e Elevações

```css
:root {
  /* ─── ELEVAÇÃO EM CONTEXTO DARK (padrão do site) ─── */

  /* Elevação 1 — sombra sutil / cards em repouso */
  --shadow-sm:
    0 1px 2px rgba(0, 0, 0, 0.3),
    0 0 0 1px rgba(255, 255, 255, 0.04);

  /* Elevação 2 — cards com hover / painéis */
  --shadow-md:
    0 4px 16px rgba(0, 0, 0, 0.4),
    0 1px 4px rgba(0, 0, 0, 0.3),
    0 0 0 1px rgba(255, 255, 255, 0.06);

  /* Elevação 3 — cards de destaque / componentes flutuantes */
  --shadow-lg:
    0 8px 32px rgba(0, 0, 0, 0.5),
    0 2px 8px rgba(0, 0, 0, 0.35),
    0 0 0 1px rgba(255, 255, 255, 0.08);

  /* Elevação 4 — modais, popovers */
  --shadow-xl:
    0 16px 64px rgba(0, 0, 0, 0.6),
    0 4px 16px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(255, 255, 255, 0.1);

  /* ─── GLOW / ACCENT SHADOWS ─── */

  /* Glow amarelo — botão primário, CTAs */
  --shadow-glow-yellow:
    0 0 20px rgba(250, 235, 55, 0.35),
    0 0 40px rgba(250, 235, 55, 0.15);

  /* Glow amarelo intenso — hover de botão primário */
  --shadow-glow-yellow-strong:
    0 0 30px rgba(250, 235, 55, 0.50),
    0 0 60px rgba(250, 235, 55, 0.25),
    0 4px 16px rgba(250, 235, 55, 0.20);

  /* Glow navy — efeito de profundidade / brilho de marca */
  --shadow-glow-navy:
    0 0 40px rgba(6, 1, 54, 0.8),
    0 8px 32px rgba(6, 1, 54, 0.6);

  /* ─── INNER SHADOWS ─── */
  --shadow-inner-subtle:   inset 0 1px 0 rgba(255, 255, 255, 0.08);
  --shadow-inner-strong:   inset 0 2px 4px rgba(0, 0, 0, 0.3);

  /* ─── BORDER-GLOW (focus ring) ─── */
  --focus-ring:            0 0 0 3px rgba(250, 235, 55, 0.45);
  --focus-ring-inset:      inset 0 0 0 2px rgba(250, 235, 55, 0.6);
}
```

### Efeitos Especiais

```css
:root {
  /* ─── BLUR ─── */
  --blur-sm:    blur(4px);
  --blur-md:    blur(12px);
  --blur-lg:    blur(24px);
  --blur-xl:    blur(40px);

  /* ─── BACKDROP BLUR (glassmorphism) ─── */
  --backdrop-sm:  backdrop-filter: blur(8px);
  --backdrop-md:  backdrop-filter: blur(20px);

  /* ─── TRANSITIONS ─── */
  --transition-fast:    150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base:    250ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow:    400ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-bounce:  300ms cubic-bezier(0.34, 1.56, 0.64, 1);

  /* ─── OPACITY ─── */
  --opacity-disabled:   0.4;
  --opacity-muted:      0.6;
  --opacity-subtle:     0.08;

  /* ─── Z-INDEX SCALE ─── */
  --z-behind:     -1;
  --z-base:        0;
  --z-raised:      10;
  --z-dropdown:    100;
  --z-sticky:      200;
  --z-overlay:     300;
  --z-modal:       400;
  --z-toast:       500;
  --z-tooltip:     600;
}
```

---

## 5. Padrão de Componentes (Especificações e Estados)

### 5.1 Botões

#### Anatomia e Dimensões

```css
/* ─── BASE DO BOTÃO ─── */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);             /* 8px entre ícone e texto */
  font-family: var(--font-primary);
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--tracking-wide);
  text-decoration: none;
  border: 2px solid transparent;
  cursor: pointer;
  transition:
    background-color var(--transition-base),
    border-color var(--transition-base),
    color var(--transition-base),
    box-shadow var(--transition-base),
    transform var(--transition-fast);
  white-space: nowrap;
  user-select: none;
  -webkit-font-smoothing: antialiased;
}

.btn:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

.btn:active {
  transform: translateY(1px) scale(0.99);
}

.btn:disabled,
.btn[aria-disabled="true"] {
  opacity: var(--opacity-disabled);
  cursor: not-allowed;
  pointer-events: none;
}
```

#### Tamanhos de Botão

```css
/* SM — 36px altura */
.btn-sm {
  height: 36px;
  padding-inline: var(--space-4);    /* 16px */
  padding-block: var(--space-2);     /* 8px */
  font-size: var(--text-sm);         /* 14px */
  border-radius: var(--radius-md);
}

/* MD — 44px altura (padrão) */
.btn-md {
  height: 44px;
  padding-inline: var(--space-6);    /* 24px */
  padding-block: var(--space-3);     /* 12px */
  font-size: var(--text-base);       /* 16px */
  border-radius: var(--radius-md);
}

/* LG — 52px altura */
.btn-lg {
  height: 52px;
  padding-inline: var(--space-8);    /* 32px */
  padding-block: var(--space-4);     /* 16px */
  font-size: var(--text-md);         /* 18px */
  border-radius: var(--radius-lg);
}

/* XL — 60px altura — Hero CTA */
.btn-xl {
  height: 60px;
  padding-inline: var(--space-10);   /* 40px */
  padding-block: var(--space-4);     /* 16px */
  font-size: var(--text-lg);         /* 20px */
  border-radius: var(--radius-lg);
}

/* PILL — variação de forma */
.btn-pill {
  border-radius: var(--radius-pill);
}
```

#### Variações de Botão

```css
/* ─── PRIMÁRIO (CTA principal) ─── */
/* Amarelo sobre navy — máximo contraste e destaque */
.btn-primary {
  background-color: var(--color-secondary);       /* #faeb37 */
  border-color: var(--color-secondary);
  color: var(--color-text-inverse);               /* #060136 */
  box-shadow: var(--shadow-glow-yellow);
}
.btn-primary:hover {
  background-color: var(--color-secondary-hover); /* #f5e000 */
  border-color: var(--color-secondary-hover);
  box-shadow: var(--shadow-glow-yellow-strong);
  transform: translateY(-1px);
}
.btn-primary:active {
  background-color: var(--color-secondary-active);
  border-color: var(--color-secondary-active);
  box-shadow: none;
  transform: translateY(0) scale(0.99);
}

/* ─── SECUNDÁRIO (ação de suporte) ─── */
/* Fundo transparente com borda branca */
.btn-secondary {
  background-color: transparent;
  border-color: rgba(255, 255, 255, 0.25);
  color: var(--color-text-primary);               /* #ffffff */
}
.btn-secondary:hover {
  background-color: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.50);
  color: var(--color-text-primary);
}
.btn-secondary:active {
  background-color: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.40);
}

/* ─── OUTLINE / GHOST AMARELO ─── */
/* Borda amarela, sem preenchimento */
.btn-outline {
  background-color: transparent;
  border-color: var(--color-secondary);
  color: var(--color-secondary);
}
.btn-outline:hover {
  background-color: rgba(250, 235, 55, 0.10);
  border-color: var(--color-secondary-hover);
  box-shadow: var(--shadow-glow-yellow);
}
.btn-outline:active {
  background-color: rgba(250, 235, 55, 0.18);
}

/* ─── DARK (para contextos de fundo claro) ─── */
.btn-dark {
  background-color: var(--color-primary);         /* #060136 */
  border-color: var(--color-primary);
  color: var(--color-secondary);                  /* #faeb37 */
}
.btn-dark:hover {
  background-color: var(--color-primary-hover);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

/* ─── GHOST / LINK-STYLE ─── */
.btn-ghost {
  background-color: transparent;
  border-color: transparent;
  color: var(--color-text-secondary);
  padding-inline: var(--space-2);
}
.btn-ghost:hover {
  color: var(--color-text-primary);
  background-color: rgba(255, 255, 255, 0.05);
}

/* ─── ICON BUTTON ─── */
.btn-icon {
  width: 44px;
  height: 44px;
  padding: 0;
  flex-shrink: 0;
}
.btn-icon.btn-sm { width: 36px; height: 36px; }
.btn-icon.btn-lg { width: 52px; height: 52px; }
```

#### Tabela de Estados por Variação

| Variação    | Default BG           | Default Color    | Hover BG                    | Active BG           |
|-------------|----------------------|------------------|-----------------------------|---------------------|
| Primary     | `#faeb37`            | `#060136`        | `#f5e000` + glow            | `#dcc900`           |
| Secondary   | `transparent`        | `#ffffff`        | `rgba(255,255,255,0.08)`    | `rgba(255,255,255,0.12)` |
| Outline     | `transparent`        | `#faeb37`        | `rgba(250,235,55,0.10)`     | `rgba(250,235,55,0.18)` |
| Dark        | `#060136`            | `#faeb37`        | `#0a0260`                   | `#030124`           |
| Ghost       | `transparent`        | `#c5c3e0`        | `rgba(255,255,255,0.05)`    | `rgba(255,255,255,0.08)` |

---

### 5.2 Inputs e Formulários

#### Campo de Input

```css
/* ─── BASE INPUT ─── */
.input {
  display: block;
  width: 100%;
  height: 52px;
  padding-inline: var(--space-4);          /* 16px */
  padding-block: var(--space-3);           /* 12px */
  font-family: var(--font-primary);
  font-size: var(--text-base);             /* 16px */
  font-weight: var(--font-weight-regular);
  color: var(--color-text-primary);
  background-color: var(--color-surface-01);
  border: 1.5px solid var(--color-border-default);
  border-radius: var(--radius-md);
  outline: none;
  transition:
    border-color var(--transition-base),
    background-color var(--transition-base),
    box-shadow var(--transition-base);
  -webkit-appearance: none;
}

/* Placeholder */
.input::placeholder {
  color: var(--color-text-muted);
  font-weight: var(--font-weight-regular);
}

/* ─── ESTADO: FOCUS / ACTIVE ─── */
.input:focus {
  border-color: var(--color-border-accent);      /* #faeb37 */
  background-color: var(--color-surface-02);
  box-shadow: var(--focus-ring);
}

/* ─── ESTADO: HOVER ─── */
.input:hover:not(:focus):not(:disabled) {
  border-color: var(--color-border-strong);
  background-color: var(--color-surface-02);
}

/* ─── ESTADO: ERROR ─── */
.input--error {
  border-color: var(--color-error);
  background-color: var(--color-error-subtle);
}
.input--error:focus {
  border-color: var(--color-error);
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.25);
}

/* ─── ESTADO: SUCCESS ─── */
.input--success {
  border-color: var(--color-success);
}
.input--success:focus {
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.25);
}

/* ─── ESTADO: DISABLED ─── */
.input:disabled {
  opacity: var(--opacity-disabled);
  cursor: not-allowed;
  background-color: var(--color-surface-01);
  border-color: var(--color-border-subtle);
}

/* ─── TEXTAREA ─── */
.textarea {
  /* Herda tudo de .input */
  height: auto;
  min-height: 120px;
  resize: vertical;
  padding-block: var(--space-4);
  line-height: var(--leading-normal);
}

/* ─── SELECT ─── */
.select {
  /* Herda .input */
  cursor: pointer;
  background-image: url("data:image/svg+xml,...");  /* Ícone de seta customizado */
  background-repeat: no-repeat;
  background-position: right var(--space-4) center;
  padding-inline-end: var(--space-10);
}
```

#### Label e Mensagens de Feedback

```css
.label {
  display: block;
  margin-block-end: var(--space-2);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-secondary);
  letter-spacing: var(--tracking-wide);
}

.label--required::after {
  content: ' *';
  color: var(--color-error);
}

.input-hint {
  margin-block-start: var(--space-1);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.input-error-msg {
  margin-block-start: var(--space-1);
  font-size: var(--text-xs);
  color: var(--color-error);
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

/* Grupo de campo completo */
.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-block-end: var(--space-6);
}
```

#### Checkbox e Radio

```css
.checkbox,
.radio {
  appearance: none;
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  border: 2px solid var(--color-border-strong);
  background-color: var(--color-surface-01);
  cursor: pointer;
  transition: all var(--transition-base);
  flex-shrink: 0;
}
.checkbox { border-radius: var(--radius-sm); }
.radio    { border-radius: var(--radius-full); }

.checkbox:checked,
.radio:checked {
  background-color: var(--color-secondary);
  border-color: var(--color-secondary);
  /* SVG checkmark / dot via background-image */
}

.checkbox:focus-visible,
.radio:focus-visible {
  box-shadow: var(--focus-ring);
}
```

---

### 5.3 Cards

#### Card Base

```css
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: var(--color-surface-01);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-xl);
  padding: var(--space-6);              /* 24px */
  box-shadow: var(--shadow-md);
  transition:
    transform var(--transition-base),
    box-shadow var(--transition-base),
    border-color var(--transition-base);
  overflow: hidden;
}

/* Efeito shine no hover (gradiente sutil) */
.card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--gradient-card-shine);
  opacity: 0;
  transition: opacity var(--transition-slow);
  pointer-events: none;
  border-radius: inherit;
}

.card:hover::before {
  opacity: 1;
}
```

#### Variações de Card

```css
/* ─── CARD INTERATIVO (com hover lift) ─── */
.card--interactive {
  cursor: pointer;
}
.card--interactive:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-border-strong);
}
.card--interactive:active {
  transform: translateY(-2px);
}

/* ─── CARD DE DESTAQUE (acento amarelo) ─── */
.card--featured {
  border-color: var(--color-secondary);
  background: linear-gradient(
    135deg,
    rgba(250, 235, 55, 0.06) 0%,
    var(--color-surface-01) 50%
  );
  box-shadow: var(--shadow-md), 0 0 0 1px rgba(250, 235, 55, 0.2);
}

/* ─── CARD GLASS (glassmorphism) ─── */
.card--glass {
  background-color: var(--color-surface-glass);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-color: rgba(255, 255, 255, 0.08);
}

/* ─── CARD DARK (máxima profundidade) ─── */
.card--dark {
  background-color: var(--color-bg-section-dark);
  border-color: var(--color-border-subtle);
}

/* ─── CARD COM IMAGEM NO TOPO ─── */
.card--media .card__media {
  margin: calc(var(--space-6) * -1);
  margin-block-end: var(--space-6);
  height: 200px;
  overflow: hidden;
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
}
.card--media .card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}
.card--media:hover .card__media img {
  transform: scale(1.05);
}
```

#### Anatomia Interna do Card

```css
.card__icon {
  width: 48px;
  height: 48px;
  margin-block-end: var(--space-4);
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(250, 235, 55, 0.10);
  border-radius: var(--radius-lg);
  color: var(--color-secondary);
}

.card__eyebrow {
  /* Overline — categoria/label acima do título */
  font-size: var(--text-xs);
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--color-secondary);
  margin-block-end: var(--space-2);
}

.card__title {
  font-size: var(--text-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  line-height: var(--leading-snug);
  margin-block-end: var(--space-3);
}

.card__body {
  font-size: var(--text-base);
  color: var(--color-text-secondary);
  line-height: var(--leading-relaxed);
  flex: 1;
}

.card__footer {
  margin-block-start: var(--space-6);
  padding-block-start: var(--space-4);
  border-block-start: 1px solid var(--color-border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
```

---

### 5.4 Badges e Tags

```css
/* ─── BASE BADGE ─── */
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding-inline: var(--space-3);        /* 12px */
  padding-block: var(--space-1);         /* 4px */
  font-family: var(--font-primary);
  font-size: var(--text-xs);             /* 12px */
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  border-radius: var(--radius-pill);
  line-height: 1.4;
  white-space: nowrap;
}

/* Variações */
.badge--primary {
  background-color: var(--color-secondary);
  color: var(--color-text-inverse);
}

.badge--secondary {
  background-color: rgba(250, 235, 55, 0.15);
  color: var(--color-secondary);
  border: 1px solid rgba(250, 235, 55, 0.3);
}

.badge--neutral {
  background-color: rgba(255, 255, 255, 0.08);
  color: var(--color-text-secondary);
  border: 1px solid var(--color-border-default);
}

.badge--success {
  background-color: var(--color-success-subtle);
  color: var(--color-success);
  border: 1px solid rgba(34, 197, 94, 0.2);
}

.badge--error {
  background-color: var(--color-error-subtle);
  color: var(--color-error);
  border: 1px solid rgba(239, 68, 68, 0.2);
}

/* ─── TAG (similar ao badge, mas com X para remoção) ─── */
.tag {
  /* Herda .badge */
  gap: var(--space-2);
  cursor: default;
}
.tag__remove {
  display: flex;
  align-items: center;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity var(--transition-fast);
}
.tag__remove:hover {
  opacity: 1;
}
```

---

### 5.5 Menu de Navegação (Header/Navbar)

```css
/* ─── HEADER / NAVBAR ─── */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-sticky);
  height: 80px;
  display: flex;
  align-items: center;
  transition:
    background-color var(--transition-base),
    backdrop-filter var(--transition-base),
    box-shadow var(--transition-base);
}

/* Estado: transparente (topo da página) */
.navbar--transparent {
  background-color: transparent;
}

/* Estado: sólido (após scroll) */
.navbar--scrolled {
  background-color: rgba(6, 1, 54, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.06),
              0 4px 24px rgba(0, 0, 0, 0.3);
}

.navbar__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: var(--grid-max-width);
  margin-inline: auto;
  padding-inline: var(--grid-margin-desktop);
}

/* Logo */
.navbar__logo {
  height: 40px;
  width: auto;
  flex-shrink: 0;
}

/* Nav links — desktop */
.navbar__nav {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  list-style: none;
}

.navbar__link {
  font-size: var(--text-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-secondary);
  text-decoration: none;
  letter-spacing: var(--tracking-wide);
  transition: color var(--transition-fast);
  position: relative;
}

.navbar__link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--color-secondary);
  transition: width var(--transition-base);
}

.navbar__link:hover {
  color: var(--color-text-primary);
}
.navbar__link:hover::after,
.navbar__link--active::after {
  width: 100%;
}
.navbar__link--active {
  color: var(--color-text-primary);
}

/* CTA no navbar */
.navbar__cta {
  margin-inline-start: var(--space-4);
}

/* Hamburguer — mobile */
.navbar__toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  padding: var(--space-2);
}
.navbar__toggle span {
  display: block;
  width: 24px;
  height: 2px;
  background-color: var(--color-text-primary);
  transition: transform var(--transition-base), opacity var(--transition-fast);
  border-radius: var(--radius-pill);
}

@media (max-width: 1023px) {
  .navbar__nav { display: none; }
  .navbar__toggle { display: flex; }
}
```

---

### 5.6 Ícones

```css
/* ─── SISTEMA DE ÍCONES ─── */
/* Recomendação: Phosphor Icons ou Lucide Icons (consistência geométrica) */
/* Tamanhos padronizados como múltiplos de 4 */

.icon-xs  { width: 12px; height: 12px; }
.icon-sm  { width: 16px; height: 16px; }
.icon-md  { width: 20px; height: 20px; }  /* Padrão para inline com texto */
.icon-lg  { width: 24px; height: 24px; }  /* Padrão para botões */
.icon-xl  { width: 32px; height: 32px; }
.icon-2xl { width: 40px; height: 40px; }
.icon-3xl { width: 48px; height: 48px; }  /* Cards de feature */

/* Ícone em container colorido */
.icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  background-color: rgba(250, 235, 55, 0.10);
  color: var(--color-secondary);
  flex-shrink: 0;
}
.icon-container--sm  { width: 36px; height: 36px; }
.icon-container--md  { width: 48px; height: 48px; }
.icon-container--lg  { width: 64px; height: 64px; }
```

---

### 5.7 Tooltips

```css
.tooltip {
  position: relative;
  display: inline-flex;
}
.tooltip__content {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--color-surface-03);
  color: var(--color-text-primary);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-semibold);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  white-space: nowrap;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--color-border-strong);
  pointer-events: none;
  opacity: 0;
  transition: opacity var(--transition-fast);
  z-index: var(--z-tooltip);
}
.tooltip:hover .tooltip__content {
  opacity: 1;
}
```

---

### 5.8 Divisores e Separadores

```css
/* Linha divisora horizontal */
.divider {
  height: 1px;
  background-color: var(--color-border-subtle);
  border: none;
  margin-block: var(--space-8);
}

/* Divisor com texto centralizado */
.divider--text {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}
.divider--text::before,
.divider--text::after {
  content: '';
  flex: 1;
  height: 1px;
  background-color: var(--color-border-subtle);
}

/* Divisor de accent amarelo */
.divider--accent {
  height: 2px;
  width: 60px;
  background-color: var(--color-secondary);
  border-radius: var(--radius-pill);
  margin-block-end: var(--space-6);
}
```

---

### 5.9 Modais e Overlays

```css
/* ─── OVERLAY ─── */
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: var(--color-surface-overlay);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: var(--z-overlay);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

/* ─── MODAL CONTAINER ─── */
.modal {
  position: relative;
  background-color: var(--color-surface-02);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-xl);
  width: 100%;
  max-width: 540px;
  max-height: calc(100vh - var(--space-8));
  overflow-y: auto;
  z-index: var(--z-modal);
}

.modal__header {
  padding: var(--space-6);
  border-block-end: 1px solid var(--color-border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal__title {
  font-size: var(--text-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.modal__body {
  padding: var(--space-6);
}

.modal__footer {
  padding: var(--space-6);
  border-block-start: 1px solid var(--color-border-subtle);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-3);
}
```

---

### 5.10 Toast / Notificações

```css
.toast-container {
  position: fixed;
  bottom: var(--space-6);
  right: var(--space-6);
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.toast {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-4);
  background-color: var(--color-surface-03);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  min-width: 300px;
  max-width: 400px;
  backdrop-filter: blur(20px);
}

.toast--success { border-color: rgba(34, 197, 94, 0.3); }
.toast--error   { border-color: rgba(239, 68, 68, 0.3); }
.toast--warning { border-color: rgba(250, 235, 55, 0.3); }
```

---

## 6. Diretrizes Estruturais de Página

### 6.1 Estrutura Macro da Página

```
┌─────────────────────────────────────┐
│  NAVBAR (fixo, z-index: 200)        │  ← altura: 80px
├─────────────────────────────────────┤
│  HERO SECTION                       │  ← 100vh ou altura mínima 720px
│  (background full-bleed com imagem  │
│   de caminhão + overlay gradient)   │
├─────────────────────────────────────┤
│  SOCIAL PROOF / NÚMEROS             │  ← seção de stats compacta, ~200px
├─────────────────────────────────────┤
│  SERVIÇOS / SOLUÇÕES                │  ← cards em grid 3 colunas
├─────────────────────────────────────┤
│  SOBRE / DIFERENCIAIS               │  ← layout 2 colunas (texto + visual)
├─────────────────────────────────────┤
│  FROTA / GALERIA                    │  ← grid de imagens ou carousel
├─────────────────────────────────────┤
│  DEPOIMENTOS                        │  ← cards de testimonials
├─────────────────────────────────────┤
│  CTA SECTION (full-bleed amarelo)   │  ← inversão de paleta: bg amarelo
├─────────────────────────────────────┤
│  CONTATO / FORMULÁRIO               │  ← 2 colunas (form + mapa/info)
├─────────────────────────────────────┤
│  FOOTER                             │  ← 4 colunas no desktop
└─────────────────────────────────────┘
```

### 6.2 Header / Navbar

**Comportamento:**
- **Posição:** `position: fixed` — permanece visível durante o scroll.
- **Altura:** `80px` em desktop, `64px` em mobile.
- **Estado inicial (topo):** fundo transparente (`background: transparent`) para fundir com o Hero.
- **Estado com scroll:** fundo navy semitransparente com `backdrop-filter: blur(20px)` ativado após rolar `80px`.
- **Logo:** posicionado à esquerda. Usar versão full-color (amarelo sobre navy) ou versão branca.
- **Links de navegação:** centralizados ou à direita. Máximo de 6 itens para clareza.
- **CTA no navbar:** botão `btn-primary btn-sm` ("Solicitar Orçamento" ou "Falar com Especialista").
- **Mobile:** hamburguer à direita, drawer lateral ou menu fullscreen com `background: var(--color-bg-base)`.

### 6.3 Hero Section

**Estrutura:**
```
[NAVBAR — 80px, fixed]
[HERO — min-height: 100vh]
  Container (2 colunas no desktop: 55% texto / 45% visual)
  ├── Coluna esquerda:
  │     Overline (label de categoria em amarelo, uppercase)
  │     H1 Display (fonte extrabold, até 6rem)
  │     Parágrafo descritivo (body-lg, ~2–3 linhas)
  │     Row de botões (CTA primário + CTA secundário)
  │     Indicadores de confiança (ícones + métricas)
  └── Coluna direita:
        Imagem/foto de caminhão ou ilustração
        (com efeito de glow/sombra amarela)
```

**Visual:**
- Background: `--color-bg-base` com textura sutil (ruído ou grade de pontos 1px semi-transparentes).
- Gradiente de sobreposição na base: `--gradient-hero-overlay`.
- Elemento decorativo: forma geométrica angular ou diagonal em amarelo (acento de marca).
- Animação de entrada: fade + translateY sutil (`animation: fadeUp 0.8s ease`).

**Espaçamentos:**
- `padding-block-start`: `calc(80px + var(--space-20))` — compensa o navbar fixo.
- `padding-block-end`: `var(--space-24)`.

### 6.4 Seção de Stats / Números

**Estrutura:**
- Fundo: `--color-surface-01` ou borda separadora sutil.
- Grid de 4 colunas (2 no mobile).
- Cada item: número em destaque (`--text-4xl`, `--font-weight-extrabold`, cor `--color-secondary`) + label descritivo.
- Separadores verticais entre os itens (borda sutil).

### 6.5 Seção de Serviços

**Estrutura:**
- Overline + H2 de seção centralizados.
- Subtítulo explicativo (`body-lg`, `--color-text-secondary`).
- Grid: 3 colunas no desktop, 2 no tablet, 1 no mobile.
- Cards com ícone, título e descrição (`.card--interactive`).
- Espaçamento: `gap: var(--grid-gutter)`.

**Regras visuais:**
- H2 de seção tem `.divider--accent` imediatamente abaixo do overline ou acima do título.
- Nunca mais de 3 linhas de texto no card de serviço — forçar concisão.

### 6.6 Seção Sobre / Diferenciais

**Estrutura:**
- Layout de 2 colunas (50/50 ou 60/40).
- Coluna de imagem: foto da operação, frota ou equipe, com border-radius `--radius-2xl` e sombra `--shadow-lg`.
- Coluna de texto: Overline → H2 → Parágrafo → Lista de diferenciais (ícone + texto) → CTA secundário.
- Pode alternar lado da imagem em seções subsequentes (direita/esquerda) para ritmo visual.

### 6.7 Seção de Galeria / Frota

**Estrutura:**
- Grid masonry ou grid uniforme (3 ou 4 colunas desktop).
- Imagens com `object-fit: cover` e hover com `scale(1.03) + overlay` de informação.
- Opcional: lightbox ao clicar.
- Fundo: `--color-bg-section-dark` para contrastar com o resto.

### 6.8 Seção de Depoimentos

**Estrutura:**
- Overline + H2 centralizados.
- Cards de depoimento: aspas grandes em amarelo, texto, nome + cargo + empresa, foto do cliente (avatar circular).
- Layout: carousel horizontal (mobile) ou grid de 3 colunas (desktop).
- Fundo: `--color-bg-section-alt`.

### 6.9 Seção CTA (Inversão de Paleta)

**Estrutura:** Seção de conversão de alto impacto.
- Fundo: `--color-secondary` (amarelo) — única seção com fundo claro/amarelo.
- Texto: `--color-text-inverse` (navy `#060136`).
- H2 impactante em navy, parágrafo, botão `btn-dark btn-xl`.
- Alinhamento centralizado.
- Pode incluir ícones de contato (WhatsApp, telefone) em navy.
- `padding-block: var(--space-24)`.

### 6.10 Seção de Contato

**Estrutura:**
- 2 colunas: formulário (60%) + informações de contato/mapa (40%).
- Formulário: campos de nome, empresa, telefone, tipo de serviço (select), mensagem, botão submit.
- Coluna de info: ícones + dados (endereço, telefone, e-mail, horário), mapa incorporado.
- Fundo: `--color-bg-base`.

### 6.11 Footer

**Estrutura — 4 colunas desktop:**
```
Col 1: Logo + tagline + redes sociais
Col 2: Links — Serviços
Col 3: Links — Institucional (Sobre, Frota, Blog, Contato)
Col 4: Contato rápido (telefone, e-mail, endereço)
```
- Fundo: `--color-bg-section-dark` (mais escuro que o body).
- Bordas: `border-block-start: 1px solid var(--color-border-subtle)`.
- Barra inferior (copyright): linha separadora + texto `--text-xs` + `--color-text-muted`.
- Links do footer: `--color-text-muted`, hover `--color-text-accent`.
- `padding-block-start: var(--space-16)`, `padding-block-end: var(--space-8)`.

### 6.12 Regras Gerais de Alinhamento e Hierarquia Visual

1. **Overline sempre precede H2 de seção** — espaçamento: `margin-block-end: var(--space-3)` entre overline e título.
2. **H2 de seção** — seguido de subtítulo/lead text com `margin-block-end: var(--space-12)` antes do conteúdo.
3. **Espaçamento mínimo entre seções:** `var(--space-16)` (64px) — nunca menos.
4. **Máximo de 3 níveis de hierarquia visual** por seção (Overline → Título → Subtítulo).
5. **Cor de destaque (amarelo) com parcimônia:** máximo 2–3 ocorrências por viewport visível.
6. **Alinhamento:** seções de conteúdo rico (serviços, depoimentos) usam alinhamento de texto à esquerda. Seções de CTA e intro usam centralizado.
7. **Imagens sempre com `alt` descritivo** e dimensões definidas (previne CLS).
8. **Animações de scroll:** elementos entram com `opacity: 0 → 1` + `translateY(20px → 0)` ao atingir viewport. Usar `IntersectionObserver` com `threshold: 0.1`.

---

## Referência Rápida — CSS Variables Completo

```css
/* Cole no :root do seu arquivo global de estilos */
:root {
  /* Colors */
  --color-brand-navy: #060136;
  --color-brand-yellow: #faeb37;
  --color-primary: #060136;
  --color-primary-hover: #0a0260;
  --color-primary-active: #030124;
  --color-secondary: #faeb37;
  --color-secondary-hover: #f5e000;
  --color-secondary-active: #dcc900;
  --color-bg-base: #060136;
  --color-bg-section-alt: #080246;
  --color-bg-section-dark: #030124;
  --color-surface-01: #0d0a4a;
  --color-surface-02: #151060;
  --color-surface-03: #1e1870;
  --color-surface-overlay: rgba(6,1,54,0.85);
  --color-surface-glass: rgba(255,255,255,0.05);
  --color-text-primary: #ffffff;
  --color-text-secondary: #c5c3e0;
  --color-text-muted: #7b79a8;
  --color-text-accent: #faeb37;
  --color-text-inverse: #060136;
  --color-border-default: rgba(255,255,255,0.10);
  --color-border-subtle: rgba(255,255,255,0.06);
  --color-border-strong: rgba(255,255,255,0.20);
  --color-border-accent: #faeb37;
  --color-success: #22c55e;
  --color-error: #ef4444;
  --color-info: #3b82f6;

  /* Typography */
  --font-primary: 'Trueno', 'Helvetica Neue', Arial, sans-serif;
  --font-weight-light: 300;
  --font-weight-regular: 400;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --font-weight-extrabold: 800;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-md: 1.125rem;
  --text-lg: 1.25rem;
  --text-xl: 1.5rem;
  --text-2xl: 1.875rem;
  --text-3xl: 2.25rem;
  --text-4xl: 3rem;
  --text-5xl: 3.75rem;
  --text-6xl: 4.5rem;
  --text-7xl: 6rem;
  --leading-none: 1;
  --leading-tight: 1.15;
  --leading-snug: 1.3;
  --leading-normal: 1.5;
  --leading-relaxed: 1.65;
  --tracking-tighter: -0.04em;
  --tracking-tight: -0.02em;
  --tracking-normal: 0em;
  --tracking-wide: 0.04em;
  --tracking-wider: 0.08em;
  --tracking-widest: 0.15em;

  /* Spacing */
  --space-0: 0px; --space-1: 4px; --space-2: 8px; --space-3: 12px;
  --space-4: 16px; --space-5: 20px; --space-6: 24px; --space-8: 32px;
  --space-10: 40px; --space-12: 48px; --space-16: 64px; --space-20: 80px;
  --space-24: 96px; --space-32: 128px; --space-40: 160px; --space-48: 192px;

  /* Border Radius */
  --radius-none: 0px; --radius-xs: 2px; --radius-sm: 4px; --radius-md: 8px;
  --radius-lg: 12px; --radius-xl: 16px; --radius-2xl: 24px; --radius-3xl: 32px;
  --radius-pill: 9999px; --radius-full: 50%;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.04);
  --shadow-md: 0 4px 16px rgba(0,0,0,0.4), 0 1px 4px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.06);
  --shadow-lg: 0 8px 32px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.08);
  --shadow-xl: 0 16px 64px rgba(0,0,0,0.6), 0 4px 16px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.1);
  --shadow-glow-yellow: 0 0 20px rgba(250,235,55,0.35), 0 0 40px rgba(250,235,55,0.15);
  --shadow-glow-yellow-strong: 0 0 30px rgba(250,235,55,0.50), 0 0 60px rgba(250,235,55,0.25), 0 4px 16px rgba(250,235,55,0.20);
  --focus-ring: 0 0 0 3px rgba(250,235,55,0.45);

  /* Transitions */
  --transition-fast: 150ms cubic-bezier(0.4,0,0.2,1);
  --transition-base: 250ms cubic-bezier(0.4,0,0.2,1);
  --transition-slow: 400ms cubic-bezier(0.4,0,0.2,1);
  --transition-bounce: 300ms cubic-bezier(0.34,1.56,0.64,1);

  /* Z-index */
  --z-behind: -1; --z-base: 0; --z-raised: 10; --z-dropdown: 100;
  --z-sticky: 200; --z-overlay: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;

  /* Grid */
  --grid-columns: 12;
  --grid-gutter: 24px;
  --grid-max-width: 1280px;
}
```

---

*Design System Caminhão — Studio Login © 2026. Todos os tokens, escalas e especificações deste documento são de uso exclusivo do projeto e devem ser implementados tal como especificados para garantir consistência visual entre todas as interfaces.*
