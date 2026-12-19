import React from "react";
import { motion } from "motion/react";
import { Leaf, Globe } from "lucide-react";
import { useI18n } from "../i18n";
import { cn } from "../lib/utils";

interface NavbarProps {
  onNavigate: (view: "intro" | "working") => void;
  currentView: "intro" | "working";
}

export default function Navbar({ onNavigate, currentView }: NavbarProps) {
  const { language, setLanguage, t } = useI18n();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/10"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate("intro")}
        >
          <div className="p-1.5 bg-green-500 rounded-lg">
            <Leaf className="w-5 h-5 text-black" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">LeafSense</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => onNavigate("intro")}
            className={cn(
              "text-sm font-medium transition-colors",
              currentView === "intro" ? "text-green-400" : "text-gray-400 hover:text-white"
            )}
          >
            {t("home")}
          </button>
          <button 
            onClick={() => onNavigate("working")}
            className={cn(
              "text-sm font-medium transition-colors",
              currentView === "working" ? "text-green-400" : "text-gray-400 hover:text-white"
            )}
          >
            {t("analysis")}
          </button>
          <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">{t("technology")}</a>
          <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">{t("contact")}</a>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
            <Globe className="w-4 h-4 text-gray-400" />
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-zinc-900">EN</option>
              <option value="hi" className="bg-zinc-900">HI</option>
              <option value="te" className="bg-zinc-900">TE</option>
              <option value="ta" className="bg-zinc-900">TA</option>
            </select>
          </div>

          <button 
            onClick={() => onNavigate("working")}
            className="px-5 py-2 bg-white text-black rounded-full text-sm font-bold hover:bg-green-400 transition-colors"
          >
            {t("getStarted")}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
