// GlobalStyle.js
import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  :root {
    /* Deep navy surfaces with a coral accent. */
    --bg: #121c27;
    --bg-alt: #16212d;
    --surface: #1a2734;
    --surface-hover: #203041;
    --border: rgba(255, 255, 255, 0.08);
    --border-strong: rgba(255, 255, 255, 0.16);

    --text: #ffffff;
    --text-muted: #a4b0bd;
    --text-faint: #6f7d8c;

    --accent: #ff6b4a;
    --accent-soft: rgba(255, 107, 74, 0.14);
    --accent-2: #ff6b4a;
    --accent-2-soft: rgba(255, 107, 74, 0.14);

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
