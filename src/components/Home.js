import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import cvFile from "../assets/Tala-Osman-CV.pdf";
import profile from "../assets/Profile.jpeg";
import { PrimaryButton, GhostButton } from "./shared/Button";
import { stagger, fadeUp } from "./shared/motion";

const Hero = styled.section.attrs({ id: "home" })`
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;

  .main {
    flex: 1;
    display: flex;
    align-items: center;
    padding: 7rem 2rem 4rem;
  }

  .inner {
    width: 100%;
    max-width: var(--section-max);
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    align-items: center;
    gap: 4rem;
  }

  h1 {
    font-family: var(--font-heading);
    font-weight: 700;
    line-height: 1.15;
    margin-bottom: 1.5rem;

    span { display: block; }
  }

  .hello {
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    &::after { content: "."; color: var(--accent); }
  }

  .im {
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: clamp(1.2rem, 2.2vw, 1.6rem);
    font-weight: 500;
    margin: 0.3rem 0 0.2rem;

    &::before {
      content: "";
      width: 56px;
      height: 2px;
      background: var(--accent);
    }
  }

  .role {
    font-size: clamp(2rem, 4.1vw, 3rem);
    white-space: nowrap;
    letter-spacing: -0.02em;
  }

  .tagline {
    max-width: 34em;
    font-size: 1rem;
    line-height: 1.8;
    color: var(--text-muted);
    margin-bottom: 2.2rem;
  }

  .cta-row { display: flex; gap: 1rem; flex-wrap: wrap; }

  .visual {
    position: relative;
    justify-self: center;
    width: min(100%, 400px);
    aspect-ratio: 1;
  }

  .ring {
    width: 100%;
    height: 100%;
    padding: 14px;
    border-radius: 50%;
    border: 14px solid var(--accent);
    background: var(--bg);

    img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
      display: block;
    }
  }

  .chev {
    position: absolute;
    top: 50%;
    width: 56px;
    height: 120px;
    transform: translateY(-50%);
    fill: none;
    stroke: var(--accent);
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.45;
  }
  .chev.l { left: -90px; }
  .chev.r { right: -90px; }

  @media (max-width: 1100px) { .chev { display: none; } }

  @media (max-width: 860px) {
    .main { padding: 6rem 1.25rem 3rem; }
    .inner { grid-template-columns: 1fr; gap: 2.5rem; }
    .visual { order: -1; width: min(70%, 260px); }
    .role { white-space: normal; }
    .ring { border-width: 10px; padding: 10px; }
  }
`;

const Chevron = ({ dir }) => (
  <svg className={`chev ${dir === "left" ? "l" : "r"}`} viewBox="0 0 56 120" aria-hidden="true">
    <polyline points={dir === "left" ? "46,6 8,60 46,114" : "10,6 48,60 10,114"} />
  </svg>
);

const Home = () => (
  <Hero>
    <div className="main">
      <motion.div className="inner" variants={stagger} initial="hidden" animate="show">
        <div>
          <motion.h1 variants={fadeUp}>
            <span className="hello">Hello</span>
            <span className="im">I'm Tala Osman</span>
            <span className="role">Software Developer</span>
          </motion.h1>
          <motion.p className="tagline" variants={fadeUp}>
            B.S. Computer Science graduate building efficient, user-friendly
            applications with React, Spring Boot, Laravel, and .NET.
          </motion.p>
          <motion.div className="cta-row" variants={fadeUp}>
            <PrimaryButton href="#projects">View Projects</PrimaryButton>
            <GhostButton href={cvFile} download="Tala-Osman-Resume.pdf">
              <FaDownload /> Download CV
            </GhostButton>
          </motion.div>
        </div>

        <motion.div className="visual" variants={fadeUp}>
          <Chevron dir="left" />
          <div className="ring">
            <img src={profile} alt="Portrait of Tala Osman" />
          </div>
          <Chevron dir="right" />
        </motion.div>
      </motion.div>
    </div>

  </Hero>
);

export default Home;
