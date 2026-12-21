import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import cvFile from "../assets/Tala-Osman-CV.pdf";
import Page from "./shared/Page";
import { PrimaryButton, GhostButton } from "./shared/Button";
import { stagger, fadeUp } from "./shared/motion";

const Body = styled(motion.div)`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 4rem;
  align-items: start;

  /* Orange dots on a vertical line. */
  .tech {
    position: relative;
    list-style: none;
    padding-left: 2.2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;

    &::before {
      content: "";
      position: absolute;
      left: 5px;
      top: 14px;
      bottom: 14px;
      width: 2px;
      background: var(--border-strong);
    }
  }

  .tech li {
    position: relative;
    padding: 1.1rem 1.3rem;
    border-radius: var(--radius-md);
    background: var(--surface);
    border: 1px solid var(--border);
    font-family: var(--font-heading);
    font-weight: 500;
    font-size: 0.95rem;

    &::before {
      content: "";
      position: absolute;
      left: -2.2rem;
      top: 50%;
      width: 12px;
      height: 12px;
      margin-top: -6px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 0 4px var(--bg);
    }
  }

  .label {
    font-family: var(--font-heading);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 1.2rem;
  }

  .lead {
    font-size: 1.12rem;
    line-height: 1.85;
    color: var(--text-muted);
    margin-bottom: 2.2rem;

    strong { color: var(--text); font-weight: 600; }
  }

  .languages {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-bottom: 2.4rem;
  }

  .languages li {
    padding: 1rem 1.2rem;
    border-radius: var(--radius-md);
    background: var(--surface);
    border: 1px solid var(--border);
    transition: border-color 0.25s ease;

    &:hover { border-color: rgba(255, 107, 74, 0.45); }

    strong {
      display: block;
      font-family: var(--font-heading);
      font-size: 1rem;
      font-weight: 600;
    }

    span {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--accent);
    }
  }

  .cta-row { display: flex; flex-wrap: wrap; gap: 1rem; }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
    .text { order: -1; }
  }

  @media (max-width: 520px) {
    .languages { grid-template-columns: 1fr; }
  }
`;

const languages = [
  { name: "English", level: "Fluent" },
  { name: "Arabic", level: "Native" },
  { name: "French", level: "Intermediate" },
];

const focus = ["React.js", "React Native", "Laravel", "Spring Boot", ".NET"];

const About = () => (
  <Page id="about">
    <Body variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      <motion.div variants={fadeUp}>
        <p className="label">Core technologies</p>
        <ul className="tech">
          {focus.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </motion.div>

      <motion.div className="text" variants={fadeUp}>
        <p className="label">Profile</p>
        <p className="lead">
          I am a <strong>Software Developer</strong> skilled in{" "}
          <strong>React.js, React Native, Laravel, Spring Boot, and .NET</strong>.
          With experience from multiple internships, I build{" "}
          <strong>efficient, user-friendly, and innovative applications</strong>.
        </p>

        <p className="label">Languages</p>
        <ul className="languages">
          {languages.map((l) => (
            <li key={l.name}>
              <strong>{l.name}</strong>
              <span>{l.level}</span>
            </li>
          ))}
        </ul>

        <div className="cta-row">
          <PrimaryButton href="#contact">Get In Touch</PrimaryButton>
          <GhostButton href={cvFile} download="Tala-Osman-Resume.pdf">
            <FaDownload /> Download CV
          </GhostButton>
        </div>
      </motion.div>
    </Body>
  </Page>
);

export default About;
