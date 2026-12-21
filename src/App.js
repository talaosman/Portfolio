import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import GlobalStyle from "./globalStyles";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import ProjectsList from "./components/Project";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ALL, ALIASES } from "./sections";

const IDS = ALL.map((s) => s.id);

// Scroll-spy: highlight the menu entry for the section in view.
function useActiveSection(enabled) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!enabled) return undefined;
    const els = IDS.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));

    // The last section is short, so it may never reach the middle of the
    // viewport; treat the bottom of the page as "last section".
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setActive(IDS[IDS.length - 1]);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);

  return active;
}

function App() {
  const [loading, setLoading] = useState(true);
  const handleLoaded = useCallback(() => setLoading(false), []);
  // True once the page itself is in the DOM (the loader's exit animation
  // delays it), so effects that look up sections don't run too early.
  const [mounted, setMounted] = useState(false);
  const active = useActiveSection(mounted);

  // The sections mount after the loader, so the browser can't jump to a
  // #hash on its own. Do it once they exist (old #volunteer links too).
  useEffect(() => {
    if (!mounted) return;
    const raw = window.location.hash.replace(/^#/, "");
    const el = document.getElementById(ALIASES[raw] || raw);
    if (el) el.scrollIntoView({ behavior: "auto" });
  }, [mounted]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Mounted before the loader so it gets the site's fonts and colors. */}
      <GlobalStyle />
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" onDone={handleLoaded} />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onAnimationStart={() => setMounted(true)}
          >
            <Navbar active={active} />
            <main>
              <Home />
              <About />
              <Experience />
              <Skills />
              <ProjectsList />
              <Education />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;
