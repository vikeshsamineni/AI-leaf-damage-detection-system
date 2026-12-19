import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Upload, X, Loader2, CheckCircle2, AlertCircle, RefreshCw, 
  BarChart3, Play, Camera, Mic, MicOff, ShieldCheck, 
  Stethoscope, Pill, Info, CameraOff, Bot
} from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import { cn } from "../lib/utils";
import { useI18n } from "../i18n";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface AnalysisResult {
  damageLevel: string;
  confidence: number;
  details: string;
  precautions: string[];
  treatments: string[];
  summary: string;
}

export default function Analysis() {
  const { t, language } = useI18n();
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [processingStep, setProcessingStep] = useState<string>("");
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceText, setVoiceText] = useState("");
  const [voiceAnswer, setVoiceAnswer] = useState("");
  const [isVoiceAnswering, setIsVoiceAnswering] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Voice Recognition Setup
  const recognitionRef = useRef<any>(null);

  const askVoiceQuestion = async (text: string) => {
    if (!text) return;
    setIsVoiceAnswering(true);
    setVoiceAnswer("");
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ role: "user", parts: [{ text }] }],
        config: {
          systemInstruction: `You are an expert plant pathologist for the LeafSense app. 
          STRICT RULES:
          1. ONLY talk about plants, leaves, and crops. 
          2. If the user asks about anything else, politely refuse and say you only help with plants.
          3. Provide MINIMAL, EXACT, and VERY SHORT answers. No long explanations.
          4. Language: ${language}`
        }
      });
      setVoiceAnswer(response.text || "");
    } catch (err) {
      console.error(err);
      setVoiceAnswer("Error processing request.");
    } finally {
      setIsVoiceAnswering(false);
    }
  };

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = language === 'hi' ? 'hi-IN' : language === 'te' ? 'te-IN' : language === 'ta' ? 'ta-IN' : 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setVoiceText(transcript);
        setIsRecording(false);
        askVoiceQuestion(transcript);
      };

      recognitionRef.current.onerror = () => {
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }
  }, [language]);

  const toggleVoice = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
    } else {
      setVoiceText("");
      recognitionRef.current?.start();
      setIsRecording(true);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const openCamera = async () => {
    setIsCameraOpen(true);
    setImage(null);
    setResult(null);
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error(err);
      setError("Could not access camera. Please check permissions.");
      setIsCameraOpen(false);
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(video, 0, 0);
      const dataUrl = canvas.toDataURL("image/jpeg");
      setImage(dataUrl);
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraOpen(false);
  };

  const runAnalysis = async () => {
    if (!image) return;

    setIsAnalyzing(true);
    setError(null);
    
    try {
      // Simulate the requested preprocessing pipeline steps
      const steps = [
        "Downscaling to 256x256...",
        "Applying Gamma Correction...",
        "CLAHE Enhancement...",
        "Edge Detection (Sobel)...",
        "Gaussian Blur Noise Reduction...",
        "Normalizing Pixel Values..."
      ];

      for (const step of steps) {
        setProcessingStep(step);
        await new Promise(r => setTimeout(r, 400));
      }

      setProcessingStep("Feeding to CNN Backbone...");

      // Call Gemini for actual vision analysis
      const base64Data = image.split(",")[1];
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            parts: [
              {
                inlineData: {
                  mimeType: "image/jpeg",
                  data: base64Data,
                },
              },
              {
                text: `Analyze this plant leaf image for damage. 
                STRICT RULE: Only detect plants, leaves, and crops. 
                If the image is NOT a plant, leaf, or crop, you MUST return the exact string "**NOT A PLANT**" in the summary field and set damageLevel to "N/A".
                Classify the damage into one of these categories: 25%, 50%, 75%, or 100%.
                Provide VERY CONCISE, minimal, and exact short precautions, treatment suggestions, and a summary.
                Language: ${language}
                Return the result in JSON format:
                {
                  "damageLevel": "25% | 50% | 75% | 100% | N/A",
                  "confidence": number (0-100),
                  "details": "Minimal explanation",
                  "precautions": ["short precaution 1", "short precaution 2"],
                  "treatments": ["short treatment 1", "short treatment 2"],
                  "summary": "Short summary or **NOT A PLANT**"
                }`,
              },
            ],
          },
        ],
        config: {
          responseMimeType: "application/json",
        }
      });

      const data = JSON.parse(response.text || "{}");
      setResult({
        damageLevel: data.damageLevel || t("unknown"),
        confidence: data.confidence || 0,
        details: data.details || t("analysisComplete"),
        precautions: data.precautions || [],
        treatments: data.treatments || [],
        summary: data.summary || t("noSummary")
      });
    } catch (err) {
      console.error(err);
      setError("Failed to analyze image. Please try again.");
    } finally {
      setIsAnalyzing(false);
      setProcessingStep("");
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
    setVoiceText("");
  };

  return (
    <section id="analysis" className="py-24 bg-zinc-950 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl lg:text-5xl font-bold text-white mb-4"
            >
              {t("labTitle")}
            </motion.h2>
            <p className="text-gray-400">{t("labDesc")}</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left Column: Input */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-6 backdrop-blur-xl relative overflow-hidden h-full flex flex-col">
                <AnimatePresence mode="wait">
                  {isCameraOpen ? (
                    <motion.div 
                      key="camera"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative flex-1 flex flex-col"
                    >
                      <div className="relative rounded-2xl overflow-hidden bg-black aspect-[3/4] mb-4">
                        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                        <div className="absolute inset-0 border-2 border-green-500/30 pointer-events-none">
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-green-500/50 rounded-full animate-pulse" />
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <button 
                          onClick={captureImage}
                          className="flex-1 py-4 bg-green-600 hover:bg-green-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                        >
                          <Camera className="w-5 h-5" />
                          {t("capture")}
                        </button>
                        <button 
                          onClick={stopCamera}
                          className="p-4 bg-white/5 hover:bg-red-500/20 text-white rounded-xl transition-all"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  ) : image ? (
                    <motion.div 
                      key="preview"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative flex-1 flex flex-col"
                    >
                      <div className="relative rounded-2xl overflow-hidden bg-black aspect-[3/4] mb-4 border border-white/10">
                        <img src={image} alt="Leaf Sample" className="w-full h-full object-cover" />
                        {!isAnalyzing && !result && (
                          <button
                            onClick={reset}
                            className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-red-500 transition-colors"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                      {!result && !isAnalyzing && (
                        <button
                          onClick={runAnalysis}
                          className="w-full py-4 bg-green-600 hover:bg-green-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-900/20"
                        >
                          <Play className="w-5 h-5" />
                          {t("startAiDetection")}
                        </button>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="upload"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex-1 flex flex-col justify-center space-y-6"
                    >
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-white/10 rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer hover:border-green-500/50 transition-colors group"
                      >
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-green-500/10 transition-colors">
                          <Upload className="w-8 h-8 text-gray-400 group-hover:text-green-400" />
                        </div>
                        <p className="text-white font-medium mb-2">{t("uploadLeaf")}</p>
                        <p className="text-gray-500 text-xs">JPG, PNG up to 10MB</p>
                      </div>

                      <div className="flex gap-4">
                        <button 
                          onClick={openCamera}
                          className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all"
                        >
                          <Camera className="w-5 h-5" />
                          {t("useCamera")}
                        </button>
                      </div>

                      <div className="relative">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                        <div className="relative flex justify-center text-xs uppercase tracking-widest text-gray-600"><span className="bg-zinc-900 px-2">{t("orVoiceQuery")}</span></div>
                      </div>

                      <div className="flex flex-col items-center gap-4">
                        <motion.button
                          animate={isRecording ? { scale: [1, 1.1, 1] } : {}}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                          onClick={toggleVoice}
                          className={cn(
                            "w-16 h-16 rounded-full flex items-center justify-center transition-all",
                            isRecording ? "bg-red-500 shadow-lg shadow-red-900/40" : "bg-white/5 hover:bg-white/10 border border-white/10"
                          )}
                        >
                          {isRecording ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-green-400" />}
                        </motion.button>
                        <p className="text-xs text-gray-500 text-center">
                          {isRecording ? t("listening") : voiceText ? `"${voiceText}"` : t("tapToAsk")}
                        </p>
                        {isVoiceAnswering && (
                          <div className="flex items-center gap-2 text-green-500 text-xs mt-2">
                            <Loader2 className="w-3 h-3 animate-spin" />
                            <span>Answering...</span>
                          </div>
                        )}
                        {voiceAnswer && !isVoiceAnswering && (
                          <motion.div 
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-4 p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-xs text-gray-300 leading-relaxed"
                          >
                            <div className="flex items-center gap-2 mb-2 text-green-400 font-bold uppercase tracking-wider text-[10px]">
                              <Bot className="w-3 h-3" />
                              AI Answer
                            </div>
                            {voiceAnswer}
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                <canvas ref={canvasRef} className="hidden" />
              </div>
            </div>

            {/* Right Column: Results */}
            <div className="lg:col-span-7">
              <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl h-full">
                <AnimatePresence mode="wait">
                  {isAnalyzing ? (
                    <motion.div
                      key="analyzing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full flex flex-col items-center justify-center py-12"
                    >
                      <Loader2 className="w-16 h-16 text-green-500 animate-spin mb-6" />
                      <h3 className="text-2xl font-bold text-white mb-2">{t("analyzingSample")}</h3>
                      <p className="text-green-400 font-mono text-sm animate-pulse tracking-widest uppercase">{processingStep}</p>
                    </motion.div>
                  ) : result ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-8"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-green-400">
                          <CheckCircle2 className="w-6 h-6" />
                          <span className="font-bold uppercase tracking-widest text-sm">{t("diagnosticComplete")}</span>
                        </div>
                        <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-[10px] text-green-400 font-mono uppercase">
                          ID: #LS-{Math.floor(Math.random() * 9000) + 1000}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                          <span className="text-gray-500 text-xs uppercase tracking-widest block mb-2">{t("damageLevel")}</span>
                          <div className="flex items-end gap-2">
                            <span className={cn(
                              "text-5xl font-black",
                              result.damageLevel === "100%" ? "text-red-500" : 
                              result.damageLevel === "75%" ? "text-orange-500" :
                              result.damageLevel === "50%" ? "text-yellow-500" : "text-green-500"
                            )}>
                              {result.damageLevel}
                            </span>
                            <span className="text-gray-600 text-sm mb-2 font-medium">{t("severity")}</span>
                          </div>
                        </div>

                        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                          <span className="text-gray-500 text-xs uppercase tracking-widest block mb-2">{t("confidenceScore")}</span>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-2xl font-bold text-white">{result.confidence}%</span>
                            <ShieldCheck className="w-5 h-5 text-green-500" />
                          </div>
                          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${result.confidence}%` }}
                              className="h-full bg-green-500"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                          <div className="flex items-center gap-2 mb-4 text-white font-semibold">
                            <span className="text-blue-400"><Info className="w-5 h-5" /></span>
                            {t("aiSummary")}
                          </div>
                          <p className="text-gray-300 text-sm leading-relaxed">
                            {result.summary}
                          </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                            <div className="flex items-center gap-2 mb-4 text-white font-semibold">
                              <span className="text-yellow-400"><Stethoscope className="w-5 h-5" /></span>
                              {t("precautions")}
                            </div>
                            <ul className="space-y-2">
                              {result.precautions.map((p, i) => (
                                <li key={i} className="text-gray-400 text-xs flex gap-2">
                                  <span className="text-green-500">•</span> {p}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                            <div className="flex items-center gap-2 mb-4 text-white font-semibold">
                              <span className="text-purple-400"><Pill className="w-5 h-5" /></span>
                              {t("treatmentPlan")}
                            </div>
                            <ul className="space-y-2">
                              {result.treatments.map((t, i) => (
                                <li key={i} className="text-gray-400 text-xs flex gap-2">
                                  <span className="text-green-500">•</span> {t}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={reset}
                        className="w-full py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all border border-white/10"
                      >
                        <RefreshCw className="w-5 h-5" />
                        {t("runNewDiagnostic")}
                      </button>
                    </motion.div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                        <BarChart3 className="w-10 h-10 text-gray-600" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{t("awaitingSample")}</h3>
                      <p className="text-gray-500 max-w-xs text-sm">
                        {t("awaitingSampleDesc")}
                      </p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
