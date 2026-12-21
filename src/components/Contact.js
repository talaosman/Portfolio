import React, { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FaPaperPlane, FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import Page from "./shared/Page";
import { stagger, fadeUp } from "./shared/motion";

const Layout = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 3rem;
  align-items: start;

  .intro {
    color: var(--text-muted);
    font-size: 1.05rem;
    line-height: 1.75;
    margin-bottom: 2.4rem;
    max-width: 34ch;
  }

  .methods {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }

  .method {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.9rem 1.1rem;
    border-radius: var(--radius-md);
    background: var(--surface);
    border: 1px solid var(--border);
    transition: border-color 0.25s ease;

    &:hover { border-color: var(--accent-line); }

    .ico {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: var(--radius-sm);
      background: var(--accent-soft);
      color: var(--accent);
    }

    small {
      display: block;
      font-size: 0.7rem;
      font-weight: 500;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--text-faint);
    }

    .val {
      font-size: 0.95rem;
      color: var(--text);
      word-break: break-word;
    }
  }

  form {
    padding: 2rem;
    border-radius: var(--radius-lg);
    background: var(--surface);
    border: 1px solid var(--border);
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 1.3rem;
  }

  label {
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text-faint);
    margin-bottom: 0.5rem;
    display: block;
  }

  input, textarea {
    width: 100%;
    padding: 0.85rem 1rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-strong);
    background: var(--bg);
    color: var(--text);
    font-size: 0.95rem;
    font-family: var(--font-body);
    transition: border-color 0.2s ease;

    &::placeholder { color: var(--text-faint); }

    &:focus {
      outline: none;
      border-color: var(--accent);
    }
  }

  textarea { resize: vertical; min-height: 150px; }

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    padding: 0.9rem 1.4rem;
    border: 1px solid var(--accent);
    background: var(--accent);
    color: var(--on-accent);
    font-family: var(--font-heading);
    font-weight: 500;
    cursor: pointer;
    border-radius: var(--radius-md);
    font-size: 0.92rem;
    transition: background 0.2s ease;

    &:hover { background: var(--accent-hover); border-color: var(--accent-hover); }
  }

  .note {
    font-size: 0.8rem;
    color: var(--text-faint);
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 2.8rem;
  }
`;

const methods = [
  { label: "Email", value: "talawww@hotmail.com", href: "mailto:talawww@hotmail.com", icon: FaEnvelope },
  { label: "Phone", value: "+961 78 841 333", href: "tel:+96178841333", icon: FaPhone },
  { label: "GitHub", value: "github.com/talaosman", href: "https://github.com/talaosman", icon: FaGithub, external: true },
  { label: "LinkedIn", value: "Tala Osman", href: "https://www.linkedin.com/in/tala-osman-380412368", icon: FaLinkedin, external: true },
  { label: "Instagram", value: "@talaosman._", href: "https://www.instagram.com/talaosman._", icon: FaInstagram, external: true },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:talawww@hotmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <Page id="contact">
      <Layout variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
        <motion.div variants={fadeUp}>
          <p className="intro">
            Have a role, project, or question in mind? Send a message and it'll
            open directly in your email client, ready to go.
          </p>
          <ul className="methods">
            {methods.map((m) => (
              <li key={m.label}>
                <a
                  className="method"
                  href={m.href}
                  {...(m.external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <span className="ico"><m.icon /></span>
                  <span className="txt">
                    <small>{m.label}</small>
                    <span className="val">{m.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.form onSubmit={handleSubmit} variants={fadeUp}>
          <div>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" placeholder="Your name"
              value={form.name} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com"
              value={form.email} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" placeholder="What would you like to talk about?"
              value={form.message} onChange={handleChange} required />
          </div>
          <button type="submit">
            <FaPaperPlane /> Send Message
          </button>
          <p className="note">Opens your default email app — no data is stored.</p>
        </motion.form>
      </Layout>
    </Page>
  );
};

export default Contact;
