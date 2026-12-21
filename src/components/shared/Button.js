import styled, { css } from "styled-components";

const base = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.8rem 1.6rem;
  border-radius: var(--radius-sm);
  font-family: var(--font-heading);
  font-weight: 500;
  font-size: 0.85rem;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
`;

export const PrimaryButton = styled.a`
  ${base}
  background: var(--accent);
  color: var(--on-accent);
  border: 1px solid var(--accent);

  &:hover { background: var(--accent-hover); border-color: var(--accent-hover); transform: translateY(-2px); }
`;

export const GhostButton = styled.a`
  ${base}
  background: transparent;
  color: var(--text);
  border: 1px solid var(--accent);

  &:hover { background: var(--accent-soft); transform: translateY(-2px); }
`;
