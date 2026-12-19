import React from "react";
import { motion } from "motion/react";
import { Upload, Camera, Mic, Leaf, ShieldCheck, Zap } from "lucide-react";
import LeafScene from "./LeafScene";
import { useI18n } from "../i18n";

interface HeroProps {
  onStartAnalysis: () => void;
}

export default function Hero({ onStartAnalysis }: HeroProps) {
  const { t } = useI18n();

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      {/* Animated Grid Overlay */}
      <div className="absolute inset-0 z-0 opacity-20" 
           style={{ backgroundImage: 'linear-gradient(#14532d 1px, transparent 1px), linear-gradient(90deg, #14532d 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      {/* Floating Particles (CSS) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full"
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.5 + 0.2
            }}
            animate={{
              y: [null, "-20px", "20px"],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-left"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-green-500/20 rounded-lg border border-green-500/30">
              <Leaf className="w-6 h-6 text-green-400" />
            </div>
            <span className="text-green-400 font-mono text-sm tracking-widest uppercase">{t("aiPoweredAgri")}</span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            {t("detectLeafDamage").split(" ").map((word, i) => (
              <motion.span key={i} variants={wordVariants} className="inline-block mr-4">
                {word}
              </motion.span>
            ))}
            <br />
            <motion.span 
              variants={wordVariants}
              className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600"
            >
              {t("withAiPrecision")}
            </motion.span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-gray-400 text-lg lg:text-xl mb-10 max-w-xl leading-relaxed"
          >
            {t("heroDesc")}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.08, boxShadow: "0 0 20px rgba(34, 197, 94, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartAnalysis}
              className="px-8 py-4 bg-green-600 text-white rounded-full font-semibold flex items-center gap-2 transition-all"
            >
              <Upload className="w-5 h-5" />
              {t("uploadImage")}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartAnalysis}
              className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-semibold flex items-center gap-2 transition-all"
            >
              <Camera className="w-5 h-5" />
              {t("scanCamera")}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartAnalysis}
              className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-semibold flex items-center gap-2 transition-all"
            >
              <Mic className="w-5 h-5" />
              {t("tryVoice")}
            </motion.button>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-12 flex items-center gap-8 text-gray-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs uppercase tracking-wider">{t("secureAnalysis")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              <span className="text-xs uppercase tracking-wider">{t("instantResults")}</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <LeafScene />
        </motion.div>
      </div>
    </section>
  );
}
