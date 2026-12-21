// GlobalStyle.js
import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  :root {
    /* Warm charcoal surfaces, soft ivory text, muted champagne accent. */
    --bg: #151413;
    --bg-alt: #1a1917;
    --surface: #201e1c;
    --surface-hover: #292623;
    --border: rgba(244, 235, 220, 0.08);
    --border-strong: rgba(244, 235, 220, 0.17);

    --text: #f4efe7;
    --text-muted: #b5ad9f;
    --text-faint: #7f786c;

    --accent: #d2b48c;
    --accent-hover: #e1c8a5;
    --accent-soft: rgba(210, 180, 140, 0.12);
    --accent-line: rgba(210, 180, 140, 0.42);
    --on-accent: #1a1612;
    --accent-2: #d2b48c;
    --accent-2-soft: rgba(210, 180, 140, 0.12);

    /* Typography */
    --font-heading: "Poppins", "Segoe UI", system-ui, sans-serif;
    --font-body: "Inter", "Segoe UI", system-ui, sans-serif;
    --font-mono: "Inter", "Segoe UI", system-ui, sans-serif;

    /* Spacing / radius */
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 14px;
    --section-max: 1120px;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  html { scroll-behavior: smooth; }

  body {
    font-family: var(--font-body);
    background: var(--bg);
    color: var(--text);
    line-height: 1.7;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4 {
    font-family: var(--font-heading);
    line-height: 1.2;
  }

  a { text-decoration: none; color: inherit; }
  ul { list-style: none; }
  button { font-family: inherit; }

  ::selection {
    background: var(--accent-soft);
    color: var(--text);
  }

  :focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: 4px;
  }

  /* Never let wide content add a horizontal scrollbar on mobile. */
  @media (max-width: 800px) {
    html, body {
      max-width: 100%;
      overflow-x: hidden;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
      scroll-behavior: auto !important;
    }
  }
`;

export default GlobalStyle;
