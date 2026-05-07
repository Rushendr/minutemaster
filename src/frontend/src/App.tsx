// ============================================================
// APP ROOT (App.tsx)
// Sets up the overall page layout:
//   Navbar → Top Ad → Editor+Preview → Bottom Ad → Footer
//
// Keyboard shortcuts:
//   Alt+N = Add new action item
//   Alt+D = Add new decision
// ============================================================

import { useCallback, useEffect } from "react";
import { AdBanner } from "./components/AdBanner";
import { EditorPane } from "./components/EditorPane";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { PreviewPane } from "./components/PreviewPane";
import { loadSavedMeeting, useAutoSave } from "./hooks/useAutoSave";
import { useMeetingStore } from "./hooks/useMeetingStore";
import { parseShareLink } from "./utils/exportUtils";
export default function App() {
  const loadMeeting = useMeetingStore((s) => s.loadMeeting);
  const addActionItem = useMeetingStore((s) => s.addActionItem);
  const addDecision = useMeetingStore((s) => s.addDecision);

  // ——— Auto-save: runs in background, saves every 2 seconds ———
  useAutoSave();

  // ——— On first load: check URL share link, then localStorage ———
  useEffect(() => {
    // 1. Check if there's meeting data encoded in the URL
    const fromUrl = parseShareLink();
    if (fromUrl) {
      loadMeeting(fromUrl);
      // Clean up URL so it doesn't persist in history
      window.history.replaceState({}, "", window.location.pathname);
      return;
    }

    // 2. Load from localStorage if available
    const saved = loadSavedMeeting();
    if (saved) {
      loadMeeting(saved);
    }
  }, [loadMeeting]);

  // ——— Keyboard shortcuts ———
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Alt+N: add new action item
      if (e.altKey && e.key === "n") {
        e.preventDefault();
        addActionItem();
      }
      // Alt+D: add new decision
      if (e.altKey && e.key === "d") {
        e.preventDefault();
        addDecision();
      }
    },
    [addActionItem, addDecision],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    // Full height flex column — footer stays at bottom
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* ——— STICKY NAV ——— */}
      <Navbar />

      {/* ——— TOP ADVERTISEMENT BANNER (960x200) ——— */}
      {/* To change: update imageUrl and linkUrl below */}
      <AdBanner
        imageUrl="https://adsection.tigoy.com/001.png"
        linkUrl="https://adsection.tigoy.com/ad001.html"
        width={960}
        height={200}
      />

      {/* ——— MAIN DUAL-PANE EDITOR ——— */}
      {/* flex-1 makes this section fill available vertical space */}
      <main
        className="flex-1 flex flex-col lg:flex-row w-full max-w-screen-2xl mx-auto"
        style={{ minHeight: "calc(100vh - 14rem)" }}
        data-ocid="main_content"
      >
        {/* Left: input controls */}
        <EditorPane />
        {/* Right: live A4 preview */}
        <PreviewPane />
      </main>

      {/* ——— BOTTOM ADVERTISEMENT BANNER (960x200) ——— */}
      {/* To change: update imageUrl and linkUrl below */}
      <AdBanner
        imageUrl="https://adsection.tigoy.com/002.png"
        linkUrl="https://adsection.tigoy.com/ad002.html"
        width={960}
        height={200}
      />

      {/* ——— PINNED FOOTER ——— */}
      <Footer />
    </div>
  );
}
