import React, { useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import Page from "./shared/Page";

const Wrap = styled.div`
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1.8rem;
    margin-bottom: 2.4rem;
  }

  .filter {
    position: relative;
    padding: 0.3rem 0;
    background: none;
    border: none;
    color: var(--text-faint);
    font-family: var(--font-heading);
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    transition: color 0.2s ease;

    &:hover { color: var(--text); }
    &[aria-pressed="true"] { color: var(--text); }

    .underline {
      position: absolute;
      left: 0;
      right: 0;
      bottom: -2px;
      height: 2px;
      background: var(--accent);
    }
  }

  .list {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.4rem;
  }

  .group {
    padding: 1.8rem;
    border-radius: var(--radius-lg);
    background: var(--surface);
    border: 1px solid var(--border);
    transition: border-color 0.25s ease;
  }

  .group:hover { border-color: rgba(255, 107, 74, 0.45); }

  .list.single .group { grid-column: 1 / -1; }

  h3 {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    font-family: var(--font-heading);
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 1.2rem;

    &::before {
      content: "";
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--accent);
    }
  }

  .items {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;
  }

  .items li {
    padding: 0.35rem 0.85rem;
    border-radius: var(--radius-sm);
    background: var(--surface-hover);
    font-size: 0.86rem;
    color: var(--text-muted);
    transition: color 0.2s ease;
  }

  .items li:hover { color: var(--text); }

  @media (max-width: 760px) {
    .list { grid-template-columns: 1fr; }
    .group { padding: 1.4rem; }
  }
`;

// Categories mirror the "Skills & Languages" section of the CV.
const groups = [
  { title: "Languages", skills: ["C++", "C#", "Java", "JavaScript", "Python", "PHP", "SQL", "Assembly", "HTML / CSS"] },
  { title: "Frameworks", skills: ["Angular", "React.js", "React Native", ".NET / ASP.NET Core", "Spring Boot", "Laravel", "JavaFX", "Bootstrap"] },
  { title: "Databases", skills: ["MySQL", "Oracle", "MongoDB", "SQL / NoSQL"] },
  { title: "Cloud & DevOps", skills: ["Microsoft Azure", "Azure DevOps", "Docker", "Vercel", "Netlify", "CI/CD"] },
  { title: "AI & Tools", skills: ["AI Coding Agents (Claude Code)", "AI-Assisted Development", "RAG", "Figma", "Illustrator", "Photoshop", "Windows"] },
  { title: "Soft Skills", skills: ["Project Management", "Time Management", "Analytical Thinking", "Problem Solving", "Teamwork", "Leadership"] },
];

const Skills = () => {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? groups : groups.filter((g) => g.title === filter);

  return (
    <Page id="skills">
      <Wrap>
        <div className="filters" role="group" aria-label="Filter skills by category">
          {["All", ...groups.map((g) => g.title)].map((name) => (
            <button
              key={name}
              type="button"
              className="filter"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
              {filter === name && (
                <motion.span className="underline" layoutId="skills-underline"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }} />
              )}
            </button>
          ))}
        </div>

        <ul className={`list${shown.length === 1 ? " single" : ""}`}>
          <AnimatePresence mode="popLayout" initial>
            {shown.map((g, i) => (
              <motion.li
                key={g.title}
                className="group"
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3>{g.title}</h3>
                <ul className="items">
                  {g.skills.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </Wrap>
    </Page>
  );
};

export default Skills;
