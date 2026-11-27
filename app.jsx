
import React, { useEffect, useRef, useState } from "react";

const TRANSLATIONS = {
  "en-IN": {
    appName: "SARTHI",
    subtitle: "Simple & Safe Helper",
    home: "Home",
    payBill: "Pay Utility Bill",
    medicines: "Medicine Reminders",
    voiceBtn: "Speak Command",
    listening: "Listening... Speak now",
    billTitle: "Electricity Bill",
    consumer: "Consumer No.",
    amount: "Amount Due",
    payNow: "Pay ₹1,240 Now",
    billPaid: "Bill Paid Successfully!",
    billReceipt: "₹1,240 paid for Electricity Bill.",
    medTitle: "Today's Medicines",
    taken: "Taken",
    markTaken: "Mark Taken",
    addMedLabel: "Add New Medicine",
    medNamePlaceholder: "Medicine name (e.g., BP Tablet)",
    addMedBtn: "Save Reminder",
    medConfirmed: "Medicine Reminder Updated!",
    voiceHint: "Say 'Bill', 'Medicine', or 'Home'",
  },
  "hi-IN": {
    appName: "सारथी",
    subtitle: "आसान और सुरक्षित मदद",
    home: "होम",
    payBill: "बिजली बिल भरें",
    medicines: "दवाई की याद",
    voiceBtn: "बोलकर बताएं",
    listening: "सुन रहे हैं... बोलें",
    billTitle: "बिजली का बिल",
    consumer: "उपभोक्ता संख्या",
    amount: "बकाया राशि",
    payNow: "अभी ₹1,240 भरें",
    billPaid: "बिल सफलतापूर्वक भरा गया!",
    billReceipt: "बिजली बिल के ₹1,240 जमा हो गए हैं।",
    medTitle: "आज की दवाइयां",
    taken: "ली जा चुकी",
    markTaken: "दवाई ली",
    addMedLabel: "नई दवाई जोड़ें",
    medNamePlaceholder: "दवाई का नाम (जैसे बीपी की गोली)",
    addMedBtn: "याद सेव करें",
    medConfirmed: "दवाई की याद अपडेट हो गई!",
    voiceHint: "'बिल', 'दवाई', या 'होम' बोलें",
  },
  "ta-IN": {
    appName: "சாரதி",
    subtitle: "எளிய மற்றும் பாதுகாப்பான உதவி",
    home: "முகப்பு",
    payBill: "மின் கட்டணம் செலுத்த",
    medicines: "மருந்து நினைவூட்டல்",
    voiceBtn: "குரல் மூலம் பேசுக",
    listening: "கேட்கிறது... பேசுங்கள்",
    billTitle: "மின்சாரக் கட்டணம்",
    consumer: "நுகர்வோர் எண்",
    amount: "செலுத்த வேண்டிய தொகை",
    payNow: "இப்போது ₹1,240 செலுத்தவும்",
    billPaid: "கட்டணம் வெற்றிகரமாக செலுத்தப்பட்டது!",
    billReceipt: "மின் கட்டணம் ₹1,240 செலுத்தப்பட்டது.",
    medTitle: "இன்றைய மருந்துகள்",
    taken: "எடுக்கப்பட்டது",
    markTaken: "எடுத்துக்கொண்டேன்",
    addMedLabel: "புதிய மருந்து சேர்க்க",
    medNamePlaceholder: "மருந்து பெயர்",
    addMedBtn: "நினைவூட்டலைச் சேமி",
    medConfirmed: "மருந்து நினைவூட்டல் புதுப்பிக்கப்பட்டது!",
    voiceHint: "'பில்', 'மருந்து', அல்லது 'முகப்பு' எனச் சொல்லவும்",
  },
  "bn-IN": {
    appName: "সারথি",
    subtitle: "সহজ ও নিরাপদ সাহায্য",
    home: "হোম",
    payBill: "বিদ্যুৎ বিল দিন",
    medicines: "ওষুধের রিমাইন্ডার",
    voiceBtn: "কথা বলে নির্দেশ দিন",
    listening: "শুনছি... বলুন",
    billTitle: "বিদ্যুৎ বিল",
    consumer: "গ্রাহক নম্বর",
    amount: "বকেয়া টাকা",
    payNow: "এখনই ₹1,240 দিন",
    billPaid: "বিল সফলভাবে পরিশোধ হয়েছে!",
    billReceipt: "বিদ্যুৎ বিলের ₹1,240 জমা হয়েছে।",
    medTitle: "আজকের ওষুধ",
    taken: "খাওয়া হয়েছে",
    markTaken: "খেয়েছি",
    addMedLabel: "নতুন ওষুধ যোগ করুন",
    medNamePlaceholder: "ওষুধের নাম",
    addMedBtn: "রিমাইন্ডার সেভ করুন",
    medConfirmed: "ওষুধের রিমাইন্ডার আপডেট হয়েছে!",
    voiceHint: "'বিল', 'ওষুধ', বা 'হোম' বলুন",
  },
};

export default function App() {
  const [lang, setLang] = useState("hi-IN");
  const [screen, setScreen] = useState("home"); // 'home' | 'bill' | 'meds'
  const [listening, setListening] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [billPaid, setBillPaid] = useState(false);

  const [meds, setMeds] = useState([
    { id: 1, name: "BP Tablet (Morning)", time: "08:00 AM", taken: true },
    { id: 2, name: "Diabetes Tablet (Lunch)", time: "01:30 PM", taken: false },
    { id: 3, name: "Heart Care Tablet (Night)", time: "09:00 PM", taken: false },
  ]);
  const [newMedName, setNewMedName] = useState("");
  const [newMedTime, setNewMedTime] = useState("08:00 PM");

  const recognitionRef = useRef(null);
  const t = TRANSLATIONS[lang];

  const speak = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const rec = new SpeechRecognition();
    rec.lang = lang;
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = (event) => {
      const spoken = event.results[0][0].transcript.toLowerCase();
      setListening(false);
      if (
        spoken.includes("bill") ||
        spoken.includes("बिल") ||
        spoken.includes("பில்") ||
        spoken.includes("বিল")
      ) {
        setScreen("bill");
        setConfirmation(null);
        speak(t.payBill);
      } else if (
        spoken.includes("med") ||
        spoken.includes("दवा") ||
        spoken.includes("மருந்து") ||
        spoken.includes("ওষুধ")
      ) {
        setScreen("meds");
        setConfirmation(null);
        speak(t.medicines);
      } else {
        setScreen("home");
        setConfirmation(null);
        speak(t.home);
      }
    };

    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
  }, [lang, t]);

  const startVoice = () => {
    setConfirmation(null);
    if (recognitionRef.current) {
      setListening(true);
      recognitionRef.current.start();
    } else {
      speak(t.voiceHint);
    }
  };

  const handlePayBill = () => {
    setBillPaid(true);
    setConfirmation({
      title: t.billPaid,
      detail: t.billReceipt,
    });
    speak(`${t.billPaid} ${t.billReceipt}`);
  };

  const toggleMedTaken = (id) => {
    setMeds((prev) =>
      prev.map((m) => (m.id === id ? { ...m, taken: !m.taken } : m))
    );
    setConfirmation({
      title: t.medConfirmed,
      detail: "",
    });
    speak(t.medConfirmed);
  };

  const handleAddMed = (e) => {
    e.preventDefault();
    if (!newMedName.trim()) return;
    setMeds((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newMedName.trim(),
        time: newMedTime,
        taken: false,
      },
    ]);
    setNewMedName("");
    setConfirmation({
      title: t.medConfirmed,
      detail: `${newMedName.trim()} (${newMedTime})`,
    });
    speak(t.medConfirmed);
  };

  return (
    <main className="mobile-frame" aria-label={t.appName}>
      {/* Top Bar: Language & App Title */}
      <header className="card" style={{ display: "grid", gap: "12px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div>
            <div style={{ fontSize: "30px", fontWeight: 900 }}>{t.appName}</div>
            <div style={{ fontSize: "18px", fontWeight: 700 }}>{t.subtitle}</div>
          </div>
          <select
            aria-label="Select Language"
            value={lang}
            onChange={(e) => {
              setLang(e.target.value);
              setConfirmation(null);
            }}
            style={{ width: "auto", minWidth: "145px" }}
          >
            <option value="hi-IN">हिन्दी (Hindi)</option>
            <option value="ta-IN">தமிழ் (Tamil)</option>
            <option value="bn-IN">বাংলা (Bengali)</option>
            <option value="en-IN">English</option>
          </select>
        </div>

        <button
          type="button"
          className={`btn btn-voice ${listening ? "listening" : ""}`}
          onClick={startVoice}
        >
          <span>🎙️</span>
          <span>{listening ? t.listening : t.voiceBtn}</span>
        </button>
        <div style={{ fontSize: "17px", fontWeight: 700, textAlign: "center" }}>
          {t.voiceHint}
        </div>
      </header>

      {/* Visual Confirmation Banner */}
      {confirmation && (
        <section className="confirmation-banner" role="status" aria-live="polite">
          <div>✅ {confirmation.title}</div>
          {confirmation.detail && (
            <div style={{ fontSize: "19px", marginTop: "6px" }}>
              {confirmation.detail}
            </div>
          )}
        </section>
      )}

      {/* Home Screen */}
      {screen === "home" && (
        <section style={{ display: "grid", gap: "16px" }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ minHeight: "96px", fontSize: "24px" }}
            onClick={() => {
              setConfirmation(null);
              setScreen("bill");
            }}
          >
            <span>💡</span>
            <span>{t.payBill}</span>
          </button>

          <button
            type="button"
            className="btn btn-success"
            style={{ minHeight: "96px", fontSize: "24px" }}
            onClick={() => {
              setConfirmation(null);
              setScreen("meds");
            }}
          >
            <span>💊</span>
            <span>{t.medicines}</span>
          </button>
        </section>
      )}

      {/* Utility Bill Screen */}
      {screen === "bill" && (
        <section className="card" style={{ display: "grid", gap: "14px" }}>
          <h1 style={{ margin: 0, fontSize: "26px" }}>💡 {t.billTitle}</h1>
          <div>
            <strong>{t.consumer}:</strong> 9048217740
          </div>
          <div>
            <strong>{t.amount}:</strong> ₹1,240
          </div>

          {!billPaid ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handlePayBill}
            >
              {t.payNow}
            </button>
          ) : (
            <div className="badge-done" style={{ textAlign: "center" }}>
              ✅ {t.billPaid}
            </div>
          )}

