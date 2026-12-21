import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import { HOME, SECTIONS } from "../sections";

const Bar = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ $scrolled }) => ($scrolled ? "0.9rem 2rem" : "1.5rem 2rem")};
  background: ${({ $scrolled }) => ($scrolled ? "rgba(21,20,19,0.9)" : "transparent")};
  backdrop-filter: ${({ $scrolled }) => ($scrolled ? "blur(14px)" : "none")};
  border-bottom: 1px solid ${({ $scrolled }) => ($scrolled ? "var(--border)" : "transparent")};
  transition: padding 0.3s ease, background 0.3s ease, border-color 0.3s ease;

  /* While the mobile menu is open the bar sits on top of it, so drop
     the scrolled backdrop to let the panel read as one surface. */
  ${({ $open }) => $open && `
    background: transparent;
    backdrop-filter: none;
    border-bottom-color: transparent;
  `}

  .logo {
    position: relative;
    z-index: 101;
    font-family: var(--font-heading);
    font-weight: 600;
    font-size: 1rem;
    letter-spacing: 0.01em;
    color: var(--text);
  }

  .links {
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  .links a {
    position: relative;
    padding: 0.4rem 0;
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: var(--text-muted);
    transition: color 0.2s ease;

    &:hover { color: var(--text); }

    &[aria-current="page"] { color: var(--text); }
  }

  .links { gap: 2.2rem; }

  /* Sliding underline under the active link. */
  .pill {
    position: absolute;
    left: 0;
    right: 0;
    bottom: -4px;
    height: 2px;
    background: var(--accent);
  }

  .menu-btn {
    display: none;
    position: relative;
    z-index: 101;
    width: 40px;
    height: 40px;
    align-items: center;
    justify-content: center;
    background: none;
    border: none;
    color: var(--text);
    font-size: 1.4rem;
    cursor: pointer;
  }

  /* Both icons occupy the same spot while one fades out and the other in. */
  .menu-btn span {
    position: absolute;
    display: flex;
  }

  @media (max-width: 980px) {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
    .links { display: none; }
    .menu-btn { display: flex; }
  }
`;

const MobilePanel = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 99;
  background: var(--bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 5rem 1.5rem 2rem;
  overflow-y: auto;

  a {
    display: flex;
    align-items: baseline;
    gap: 0.9rem;
    padding: 0.55rem 1.2rem;
    font-family: var(--font-heading);
    font-size: 1.8rem;
    font-weight: 600;
    color: var(--text-muted);
    transition: color 0.2s ease;

    small {
      font-family: var(--font-body);
      font-size: 0.72rem;
      font-weight: 500;
      letter-spacing: 0.1em;
      color: var(--text-faint);
    }

    &[aria-current="page"] { color: var(--text); small { color: var(--accent); } }
  }
`;

const mobileItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

const Navbar = ({ active }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll behind the open menu, close it on Escape, and
  // close it if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 980 && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);
  const current = (id) => (active === id ? "page" : undefined);

  return (
    <>
      <Bar $scrolled={scrolled} $open={open} aria-label="Main">
        <a href="#home" className="logo" onClick={close} aria-current={current(HOME.id)}>
          Tala Osman
        </a>

        <div className="links">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={current(s.id)}>
              {active === s.id && (
                <motion.span
                  className="pill"
                  layoutId="nav-pill"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
              {s.label}
            </a>
          ))}
        </div>

        {/* One toggle for both states: the bar sits above the panel, so a
            separate close button inside the panel would show alongside it. */}
        <button
          className="menu-btn"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <AnimatePresence initial={false}>
            <motion.span
              key={open ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {open ? <FaTimes /> : <FaBars />}
            </motion.span>
          </AnimatePresence>
        </button>
      </Bar>

      <AnimatePresence>
        {open && (
          <MobilePanel
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.25, staggerChildren: 0.04, delayChildren: 0.05 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            {[HOME, ...SECTIONS].map((s, i) => (
              <motion.a
                key={s.id}
                href={`#${s.id}`}
                onClick={close}
                aria-current={current(s.id)}
                variants={mobileItem}
              >
                <small>{String(i).padStart(2, "0")}</small>
                {s.label}
              </motion.a>
            ))}
          </MobilePanel>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
