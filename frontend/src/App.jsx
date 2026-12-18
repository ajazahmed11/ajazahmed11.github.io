import { useEffect, useState } from "react";
import { useTheme } from "./context/themeContext";
import { navWorkspaces } from "./data/profile";
import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import WorkSection from "./components/WorkSection";
import NotesSection from "./components/NotesSection";
import SkillsSection from "./components/SkillsSection";
import AboutSection from "./components/AboutSection";
import DetailModal from "./components/DetailModal";
import CommandPalette from "./components/CommandPalette";
import Footer from "./components/Footer";

export default function App() {
  const { cycleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("work");
  const [modalState, setModalState] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const sections = navWorkspaces
      .map((ws) => document.getElementById(ws.id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const target = e.target;
      const inEditable =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setModalState(null);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (inEditable || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "/") {
        e.preventDefault();
        setModalState(null);
        setPaletteOpen(true);
        return;
      }

      if (paletteOpen || modalState) return;

      if (e.key.toLowerCase() === "t") {
        e.preventDefault();
        cycleTheme();
        return;
      }

      const idx = Number(e.key);
      if (idx >= 1 && idx <= navWorkspaces.length) {
        const ws = navWorkspaces[idx - 1];
        document.getElementById(ws.id)?.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cycleTheme, paletteOpen, modalState]);

  const handleInspectProject = (project) => {
    setModalState({ kind: "project", data: project });
  };

  const handleInspectNote = (note) => {
    setModalState({ kind: "note", data: note });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        activeSection={activeSection}
        onOpenPalette={() => {
          setModalState(null);
          setPaletteOpen(true);
        }}
      />

      <main className="flex-1">
        <Hero />
        <WorkSection onInspectProject={handleInspectProject} />
        <NotesSection onInspectNote={handleInspectNote} />
        <SkillsSection />
        <AboutSection />
      </main>

      <Footer />

      <DetailModal
        modalState={modalState}
        onClose={() => setModalState(null)}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onInspectProject={handleInspectProject}
        onInspectNote={handleInspectNote}
      />
    </div>
  );
}
