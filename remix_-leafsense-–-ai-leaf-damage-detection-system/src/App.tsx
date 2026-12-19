import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Analysis from "./components/Analysis";
import Chatbox from "./components/Chatbox";
import { LanguageProvider } from "./i18n";

export default function App() {
  const [view, setView] = useState<"intro" | "working">("intro");

  const handleNavigate = (newView: "intro" | "working") => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-black text-white selection:bg-green-500/30">
        <Navbar onNavigate={handleNavigate} currentView={view} />
        <main>
          {view === "intro" ? (
            <Hero onStartAnalysis={() => handleNavigate("working")} />
          ) : (
            <Analysis />
          )}
        </main>
        
        <Chatbox />
        
        <footer className="py-12 bg-black border-t border-white/5">
          <div className="container mx-auto px-6 text-center">
            <p className="text-gray-600 text-sm">
              © 2026 LeafSense AI. Advanced Crop Diagnostics & Plant Health Monitoring.
            </p>
          </div>
        </footer>
      </div>
    </LanguageProvider>
  );
}
