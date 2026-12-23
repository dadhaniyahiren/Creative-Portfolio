import { useCallback, useEffect, useState } from "react";
import ContactFooter from "./components/ContactFooter";
import ContactPage from "./components/ContactPage";
import Faq from "./components/Faq";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Preloader from "./components/Preloader";
import ResumePage from "./components/ResumePage";
import SiteNav from "./components/SiteNav";
import Story from "./components/Story";
import Voices from "./components/Voices";
import Work from "./components/Work";
import WorkPage from "./components/WorkPage";
import { useAdaptiveGrid } from "./hooks/useAdaptiveGrid";
import { useDocumentMeta } from "./hooks/useDocumentMeta";
import { useLenis } from "./hooks/useLenis";
import { useReducedMotion } from "./hooks/useReducedMotion";

function normalizeRoute(pathname) {
  if (pathname && pathname.startsWith("/work")) return "/work";
  if (pathname && pathname.startsWith("/resume")) return "/resume";
  if (pathname && pathname.startsWith("/contact")) return "/contact";
  return "/";
}

export default function App() {
  useAdaptiveGrid();
  const reducedMotion = useReducedMotion();
  const lenisRef = useLenis(reducedMotion);

  const [preloaderDone, setPreloaderDone] = useState(reducedMotion);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(() =>
    normalizeRoute(window.location.pathname)
  );
  useDocumentMeta(currentPath);
  const [pendingScrollTarget, setPendingScrollTarget] = useState(null);

  useEffect(() => {
    function handlePopState() {
      setCurrentPath(normalizeRoute(window.location.pathname));
      setModalOpen(false);
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Coordinate Lenis scroll locking across preloader, mobile menu, and project modal
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (!preloaderDone || menuOpen || modalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [preloaderDone, menuOpen, modalOpen, lenisRef]);

  const handleNavigate = useCallback(
    (path) => {
      const normalized = normalizeRoute(path);
      if (normalized !== currentPath) {
        window.history.pushState({}, "", normalized);
        setCurrentPath(normalized);
        setModalOpen(false);
      }
      setPendingScrollTarget({ selector: "#top", nonce: Date.now() });
    },
    [currentPath]
  );

  const handleScrollTo = useCallback(
    (selector) => {
      if (selector !== "#contact" && currentPath !== "/") {
        window.history.pushState({}, "", "/");
        setCurrentPath("/");
        setModalOpen(false);
      }
      setPendingScrollTarget({ selector, nonce: Date.now() });
    },
    [currentPath]
  );

  // Execute queued navigation/anchor scrolls after route DOM mounts & Lenis resizes
  useEffect(() => {
    if (!pendingScrollTarget || menuOpen || !preloaderDone || modalOpen) return;

    const { selector } = pendingScrollTarget;
    if (selector !== "#top" && selector !== "#contact" && currentPath !== "/") {
      return;
    }

    let raf1 = 0;
    let raf2 = 0;

    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        const lenis = lenisRef.current;
        if (lenis) {
          lenis.resize();
          lenis.start();
        }

        if (selector === "#top") {
          if (lenis) {
            lenis.scrollTo(0, { immediate: true, force: true });
          } else {
            window.scrollTo(0, 0);
          }
        } else {
          const target = document.querySelector(selector);
          if (target) {
            const topY =
              target.getBoundingClientRect().top + window.scrollY;
            if (reducedMotion || !lenis) {
              window.scrollTo({ top: topY, behavior: "auto" });
            } else {
              lenis.resize();
              lenis.scrollTo(topY, { force: true });
            }
          }
        }

        setPendingScrollTarget(null);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [
    pendingScrollTarget,
    currentPath,
    menuOpen,
    preloaderDone,
    modalOpen,
    reducedMotion,
    lenisRef,
  ]);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <>
      <div className="paper-margins" aria-hidden="true" />
      <Preloader onComplete={handlePreloaderComplete} />

      <SiteNav
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onScrollTo={handleScrollTo}
        onMenuToggle={setMenuOpen}
      />

      <main>
        {currentPath === "/work" ? (
          <WorkPage
            onNavigate={handleNavigate}
            onModalChange={setModalOpen}
          />
        ) : currentPath === "/resume" ? (
          <ResumePage onNavigate={handleNavigate} />
        ) : currentPath === "/contact" ? (
          <ContactPage onNavigate={handleNavigate} />
        ) : (
          <>
            <Hero />
            <Marquee />
            <Story />
            <Work
              onNavigate={handleNavigate}
              onModalChange={setModalOpen}
            />
            <Voices />
            <Faq />
          </>
        )}
      </main>

      <ContactFooter
        minimal={currentPath === "/contact" || currentPath === "/resume"}
        onNavigate={handleNavigate}
      />
    </>
  );
}
