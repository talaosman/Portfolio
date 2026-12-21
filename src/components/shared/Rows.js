import styled from "styled-components";
import { motion } from "framer-motion";

// Timeline of cards with orange dots on a vertical line.
// Used by Experience and Education.
export const RowList = styled(motion.ol)`
  position: relative;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  padding-left: 2.4rem;

  &::before {
    content: "";
    position: absolute;
    left: 5px;
    top: 24px;
    bottom: 24px;
    width: 2px;
    background: var(--border-strong);
  }

  .row {
    position: relative;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.4rem 2rem;
    padding: 1.8rem 2rem;
    border-radius: var(--radius-lg);
    background: var(--surface);
    border: 1px solid var(--border);
    transition: border-color 0.25s ease, background 0.25s ease;
  }

  .row:hover { border-color: rgba(255, 107, 74, 0.45); }

  .row::before {
    content: "";
    position: absolute;
    left: calc(-2.4rem + 0px);
    top: 2.25rem;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 0 4px var(--bg);
  }

  .row > div { order: 1; }

  .meta {
    order: 2;
    text-align: right;
    font-size: 0.85rem;
    color: var(--text-muted);
    line-height: 1.6;
    padding-top: 0.25rem;

    .when {
      display: block;
      color: var(--accent);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  }

  h2, h3 {
    font-family: var(--font-heading);
    font-size: clamp(1.1rem, 2vw, 1.3rem);
    font-weight: 600;
    line-height: 1.3;
  }

  .org {
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--text-muted);
    margin: 0.2rem 0 0.9rem;
  }

  .desc {
    max-width: 46em;
    font-size: 0.95rem;
    line-height: 1.75;
    color: var(--text-muted);
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1.2rem;
    list-style: none;

    li {
      padding: 0.25rem 0.75rem;
      border-radius: var(--radius-sm);
      background: var(--accent-soft);
      font-size: 0.78rem;
      font-weight: 500;
      color: #ff9a82;
    }
  }

  @media (max-width: 760px) {
    padding-left: 1.7rem;
    &::before { left: 3px; }
    .row { grid-template-columns: 1fr; padding: 1.4rem; }
    .row::before { left: calc(-1.7rem - 2px); }
    .meta { order: 0; text-align: left; }
  }
`;
