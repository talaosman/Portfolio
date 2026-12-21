import React from "react";
import styled from "styled-components";
import { SECTIONS } from "../../sections";

// One full-width band per section; every other band is slightly lighter
// so the sections read as distinct blocks while scrolling.
const Band = styled.section`
  background: ${({ $alt }) => ($alt ? "var(--bg-alt)" : "var(--bg)")};
  border-top: 1px solid var(--border);

  .inner {
    max-width: var(--section-max);
    margin: 0 auto;
    padding: 6.5rem 2rem;
  }

  .page-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1.5rem;
    margin-bottom: 2.6rem;
  }

  h2.page-title {
    font-family: var(--font-heading);
    font-size: clamp(2rem, 4.5vw, 3rem);
    font-weight: 700;
    letter-spacing: -0.01em;
    line-height: 1.15;

    &::after { content: "."; color: var(--accent); }
  }

  .index {
    flex-shrink: 0;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--accent);
    font-variant-numeric: tabular-nums;
  }

  @media (max-width: 640px) {
    .inner { padding: 4.5rem 1.25rem; }
    .page-head { margin-bottom: 1.8rem; }
  }
`;

const Page = ({ id, children }) => {
  const index = SECTIONS.findIndex((s) => s.id === id);
  const section = SECTIONS[index];
  return (
    <Band id={id} $alt={index % 2 === 1} aria-labelledby={`${id}-title`}>
      <div className="inner">
        <header className="page-head">
          <h2 className="page-title" id={`${id}-title`}>{section.title}</h2>
          <span className="index">
            {String(index + 1).padStart(2, "0")} / {String(SECTIONS.length).padStart(2, "0")}
          </span>
        </header>
        {children}
      </div>
    </Band>
  );
};

export default Page;
