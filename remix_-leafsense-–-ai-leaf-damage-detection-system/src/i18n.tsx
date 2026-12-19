import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "hi" | "te" | "ta";

interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

const translations: Translations = {
  // Navbar
  home: { en: "Home", hi: "होम", te: "హోమ్", ta: "முகப்பு" },
  analysis: { en: "Analysis", hi: "विश्लेषण", te: "విశ్లేషణ", ta: "பகுப்பாய்வு" },
  technology: { en: "Technology", hi: "तकनीक", te: "సాంకేతికత", ta: "தொழில்நுட்பம்" },
  contact: { en: "Contact", hi: "संपर्क", te: "సంప్రదించండి", ta: "தொடர்பு" },
  getStarted: { en: "Get Started", hi: "शुरू करें", te: "ప్రారంభించండి", ta: "தொடங்குங்கள்" },

  // Hero
  aiPoweredAgri: { en: "AI-Powered Agriculture", hi: "एआई-संचालित कृषि", te: "AI-ఆధారిత వ్యవసాయం", ta: "AI-ஆற்றல் கொண்ட விவசாயம்" },
  detectLeafDamage: { en: "Detect Leaf Damage", hi: "पत्तियों के नुकसान का पता लगाएं", te: "ఆకు నష్టాన్ని గుర్తించండి", ta: "இலை சேதத்தை கண்டறியவும்" },
  withAiPrecision: { en: "with AI Precision", hi: "एआई सटीकता के साथ", te: "AI ఖచ్చితత్వంతో", ta: "AI துல்லியத்துடன்" },
  heroDesc: { 
    en: "Upload or scan a leaf to get instant AI-powered damage analysis. Our system provides real-time classification for 25%, 50%, 75%, and 100% damage levels.",
    hi: "त्वरित एआई-संचालित क्षति विश्लेषण प्राप्त करने के लिए एक पत्ती अपलोड या स्कैन करें। हमारा सिस्टम रीयल-टाइम वर्गीकरण प्रदान करता है।",
    te: "తక్షణ AI-ఆధారిత నష్ట విశ్లేషణను పొందడానికి ఆకును అప్‌లోడ్ చేయండి లేదా స్కాన్ చేయండి. మా సిస్టమ్ నిజ-సమయ వర్గీకరణను అందిస్తుంది.",
    ta: "உடனடி AI-இயங்கும் சேத பகுப்பாய்வைப் பெற இலையைப் பதிவேற்றவும் அல்லது ஸ்கேன் செய்யவும். எங்கள் அமைப்பு நிகழ்நேர வகைப்பாட்டை வழங்குகிறது."
  },
  uploadImage: { en: "Upload Image", hi: "छवि अपलोड करें", te: "చిత్రాన్ని అప్‌లోడ్ చేయండి", ta: "படத்தைப் பதிவேற்றவும்" },
  scanCamera: { en: "Scan with Camera", hi: "कैमरे से स्कैन करें", te: "కెమెరాతో స్కాన్ చేయండి", ta: "கேமரா மூலம் ஸ்கேன் செய்யவும்" },
  tryVoice: { en: "Try Voice Input", hi: "वॉयस इनपुट", te: "వాయిస్ ఇన్‌పుట్", ta: "குరல் உள்ளீடு" },
  secureAnalysis: { en: "Secure Analysis", hi: "सुरक्षित विश्लेषण", te: "సురక్షిత విశ్లేషణ", ta: "பாதுகாப்பான பகுப்பாய்வு" },
  instantResults: { en: "Instant Results", hi: "त्वरित परिणाम", te: "తక్షణ ఫలితాలు", ta: "உடனடி முடிவுகள்" },

  // Analysis
  labTitle: { en: "Leaf Analysis Lab", hi: "पत्ती विश्लेषण लैब", te: "ఆకు విశ్లేషణ ల్యాబ్", ta: "இலை பகுப்பாய்வு ஆய்வகம்" },
  labDesc: { en: "Scan or upload your leaf sample for high-precision AI diagnostics.", hi: "उच्च-सटीकता एआई निदान के लिए अपना पत्ती नमूना स्कैन या अपलोड करें।", te: "అధిక-ఖచ్చితమైన AI నిర్ధారణ కోసం మీ ఆకు నమూనాను స్కాన్ చేయండి లేదా అప్‌లోడ్ చేయండి.", ta: "உயர் துல்லியமான AI கண்டறிதலுக்காக உங்கள் இலை மாதிரியை ஸ்கேன் செய்யவும் அல்லது பதிவேற்றவும்." },
  capture: { en: "Capture", hi: "कैप्चर करें", te: "క్యాప్చర్", ta: "பிடிப்பு" },
  startAiDetection: { en: "Start AI Detection", hi: "एआई डिटेक्शन शुरू करें", te: "AI గుర్తింపును ప్రారంభించండి", ta: "AI கண்டறிதலைத் தொடங்கவும்" },
  uploadLeaf: { en: "Upload leaf image", hi: "पत्ती की छवि अपलोड करें", te: "ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి", ta: "இலை படத்தைப் பதிவேற்றவும்" },
  useCamera: { en: "Use Camera", hi: "कैमरे का उपयोग करें", te: "కెమెరా ఉపయోగించండి", ta: "கேமராவைப் பயன்படுத்தவும்" },
  orVoiceQuery: { en: "Or Voice Query", hi: "या वॉयस क्वेरी", te: "లేదా వాయిస్ క్వెరీ", ta: "அல்லదు குரல் வினவல்" },
  listening: { en: "Listening...", hi: "सुन रहा हूँ...", te: "వింటున్నాను...", ta: "கேட்கிறது..." },
  tapToAsk: { en: "Tap to ask about plant health", hi: "पौधे के स्वास्थ्य के बारे में पूछने के लिए टैप करें", te: "మొక్కల ఆరోగ్యం గురించి అడగడానికి నొక్కండి", ta: "தாவர ஆரோக்கியத்தைப் பற்றி கேட்க தட்டவும்" },
  analyzingSample: { en: "Analyzing Sample", hi: "नमूने का विश्लेषण", te: "నమూనాను విశ్లేషిస్తోంది", ta: "மாதிரியை பகுப்பாய்வு செய்கிறது" },
  diagnosticComplete: { en: "Diagnostic Complete", hi: "निदान पूर्ण", te: "నిర్ధారణ పూర్తయింది", ta: "கண்டறிதல் முடிந்தது" },
  damageLevel: { en: "Damage Level", hi: "नुकसान का स्तर", te: "నష్టం స్థాయి", ta: "சேத நிலை" },
  severity: { en: "Severity", hi: "गंभीरता", te: "తీవ్రత", ta: "தீவிரம்" },
  confidenceScore: { en: "Confidence Score", hi: "आत्मविश्वास स्कोर", te: "విశ్వాస స్కోరు", ta: "நம்பிக்கை மதிப்பெண்" },
  aiSummary: { en: "AI Recommendation Summary", hi: "एआई सिफारिश सारांश", te: "AI సిఫార్సు సారాంశం", ta: "AI பரிந்துரை சுருக்கம்" },
  precautions: { en: "Precautions", hi: "सावधानियां", te: "జాగ్రత్తలు", ta: "முன்னெச்சரிக்கைகள்" },
  treatmentPlan: { en: "Treatment Plan", hi: "उपचार योजना", te: "చికిత్స ప్రణాళిక", ta: "சிகிச்சை திட்டம்" },
  runNewDiagnostic: { en: "Run New Diagnostic", hi: "नया निदान चलाएं", te: "కొత్త నిర్ధారణను అమలు చేయండి", ta: "புதிய கண்டறிதலை இயக்கவும்" },
  awaitingSample: { en: "Awaiting Sample", hi: "नमूने की प्रतीक्षा है", te: "నమూనా కోసం వేచి ఉంది", ta: "மாதிரிக்காக காத்திருக்கிறது" },
  awaitingSampleDesc: { en: "Please provide a leaf image via upload or camera to begin.", hi: "शुरू करने के लिए कृपया अपलोड या कैमरे के माध्यम से एक पत्ती की छवि प्रदान करें।", te: "ప్రారంభించడానికి దయచేసి అప్‌లోడ్ లేదా కెమెరా ద్వారా ఆకు చిత్రాన్ని అందించండి.", ta: "தொடங்குவதற்கு பதிவேற்றம் அல்லது கேமரா மூலம் இலை படத்தை வழங்கவும்." },

  // Chatbox
  chatGreeting: { en: "Hello! I'm your LeafSense assistant. I only detect plants and leaves. How can I help?", hi: "नमस्ते! मैं आपका लीफसेंस सहायक हूं। मैं केवल पौधों और पत्तियों का पता लगाता हूं।", te: "హలో! నేను మీ లీఫ్ సెన్స్ అసిస్టెంట్. నేను మొక్కలు మరియు ఆకులను మాత్రమే గుర్తిస్తాను.", ta: "வணக்கம்! நான் உங்கள் லீஃப்சென்ஸ் உதவியாளர். நான் தாவரங்கள் மற்றும் இலைகளை மட்டுமே கண்டுபிடிப்பேன்." },
  chatPlaceholder: { en: "Ask about leaf diseases...", hi: "पत्ती रोगों के बारे में पूछें...", te: "ఆకు వ్యాధుల గురించి అడగండి...", ta: "இலை நோய்கள் பற்றி கேளுங்கள்..." },
  online: { en: "Online", hi: "ऑनलाइन", te: "ఆన్‌లైన్", ta: "ஆன்லைன்" },

  // General
  unknown: { en: "Unknown", hi: "अज्ञात", te: "తెలియదు", ta: "தெரியவில்லை" },
  analysisComplete: { en: "Analysis complete.", hi: "विश्लेषण पूर्ण।", te: "విశ్లేషణ పూర్తయింది.", ta: "பகுப்பாய்வு முடிந்தது." },
  noSummary: { en: "No summary available.", hi: "कोई सारांश उपलब्ध नहीं है।", te: "సారాంశం అందుబాటులో లేదు.", ta: "சுருக்கம் இல்லை." },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useI18n must be used within a LanguageProvider");
  }
  return context;
};
