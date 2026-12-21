import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import Page from "./shared/Page";
import { RowList } from "./shared/Rows";
import { stagger, fadeUp } from "./shared/motion";

const SubHead = styled(motion.h2)`
  font-family: var(--font-heading);
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  margin: 4.5rem 0 1.8rem;

  &::after { content: "."; color: var(--accent); }
`;

const roles = [
  {
    title: "Full Stack Software Engineer",
    company: "Aperture Tech Solutions",
    when: "08/2026 – Present",
    where: "Downtown, Lebanon",
    desc: "Developing an insurance management system for MedGulf using Angular on the frontend and .NET on the backend. Using AI agents in the development workflow to speed up coding, testing, and delivery.",
    tags: ["Angular", ".NET", "AI Agents"],
  },
  {
    title: "Software Intern",
    company: "Dualcom Consulting / Nokia",
    when: "07/2025 – 09/2025",
    where: "Khaldeh, Lebanon",
    desc: "Developed features using React.js & Spring Boot. Worked on AI-driven solutions.",
    tags: ["React.js", "Spring Boot", "AI"],
  },
  {
    title: ".NET Developer Intern",
    company: "Inkript Resources Group",
    when: "01/2025 – 02/2025",
    where: "Beirut, Lebanon",
    desc: "Built RESTful APIs with ASP.NET Core. Improved database architecture, worked in Agile Scrum.",
    tags: ["ASP.NET Core", "REST APIs", "Agile Scrum"],
  },
  {
    title: "Accounting Intern",
    company: "Sara Food Group",
    when: "04/2022 – 05/2022",
    where: "Khaldeh, Lebanon",
    desc: "Processed credit/debit transactions & created reports for business decisions.",
    tags: ["Accounting", "Reporting"],
  },
];

const volunteer = [
  {
    title: "مؤسسة الأمير مجيد ارسلان",
    desc: "Inputting & organizing client data to provide free medical care",
    when: "03/2022 – 05/2022",
    where: "Choueifat, Lebanon",
  },
  {
    title: "Environmental Club – Amjad High School",
    desc: "Cleaned streets, planted trees, lectures on climate change",
  },
];

const Experience = () => (
  <Page id="experience">
    <RowList variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      {roles.map((r) => (
        <motion.li className="row" key={r.title} variants={fadeUp}>
          <p className="meta">
            <span className="when">{r.when}</span>
            {r.where}
          </p>
          <div>
            <h3>{r.title}</h3>
            <p className="org">{r.company}</p>
            <p className="desc">{r.desc}</p>
            <ul className="tags">
              {r.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </motion.li>
      ))}
    </RowList>

    <SubHead initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      Volunteer &amp; Extracurricular
    </SubHead>
    <RowList initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}>
      {volunteer.map((v) => (
        <li className="row" key={v.title}>
          <p className="meta">
            {v.when ? (
              <>
                <span className="when">{v.when}</span>
                {v.where}
              </>
            ) : null}
          </p>
          <div>
            <h3>{v.title}</h3>
            <p className="desc" style={{ marginTop: "0.5rem" }}>{v.desc}</p>
          </div>
        </li>
      ))}
    </RowList>
  </Page>
);

export default Experience;
