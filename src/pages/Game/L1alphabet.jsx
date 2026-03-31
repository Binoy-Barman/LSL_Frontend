import React, { useState, useEffect, useCallback, useRef } from "react";
import { Trophy, Heart, RefreshCcw, ChevronUp, ChevronDown } from "lucide-react";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const CLOUD_COUNT = 5;

// ── Realistic Helicopter (faces RIGHT) ──────────────────────────────────────
function RealisticHelicopter() {
  return (
    <div style={{ position: "relative", width: 210, height: 130 }}>
      <svg
        width="210" height="130"
        viewBox="0 0 210 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.5))" }}
      >
        {/* ── TAIL BOOM ── */}
        <path d="M38 70 L10 64 L10 78 L38 76 Z" fill="#162d4a" />
        <path d="M10 64 L2 61 L2 81 L10 78 Z" fill="#0f2035" />
        {/* tail fin vertical */}
        <path d="M6 58 L12 58 L12 80 L6 80 Z" rx="2" fill="#0a1a2e" />
        {/* tail fin horizontal */}
        <path d="M2 72 L18 68 L18 74 L2 76 Z" fill="#0f2035" />

        {/* ── MAIN FUSELAGE ── */}
        {/* belly / underside */}
        <path d="M36 74 Q90 92 158 78 L158 86 Q90 102 36 84 Z" fill="#0a1e3d" />
        {/* main body shell */}
        <path d="M36 44 Q60 30 118 32 Q163 32 174 56 Q180 68 158 78 Q90 90 36 74 Z" fill="#1a4f8a" />
        {/* top highlight stripe */}
        <path d="M58 34 Q100 26 128 30 Q155 34 166 50 Q155 38 128 34 Q100 28 58 34 Z" fill="#2a6ab5" opacity="0.65" />
        {/* belly highlight */}
        <path d="M50 78 Q100 88 150 80" stroke="rgba(255,255,255,0.08)" strokeWidth="2" fill="none" />

        {/* ── COCKPIT NOSE / WINDSHIELD ── */}
        {/* dark frame */}
        <path d="M118 32 Q163 32 174 56 Q158 44 138 38 Q126 34 118 32 Z" fill="#091828" />
        {/* main glass */}
        <path d="M126 36 Q152 36 164 54 Q150 44 130 40 Z" fill="#5bb8f5" opacity="0.82" />
        {/* side glass */}
        <path d="M120 37 Q128 39 130 40 Q124 36 120 37 Z" fill="#aadcff" opacity="0.5" />
        {/* glass center divider */}
        <line x1="148" y1="35" x2="158" y2="58" stroke="#091828" strokeWidth="2.5" />
        {/* windshield reflection */}
        <path d="M130 38 Q142 37 150 43 Q140 38 130 38 Z" fill="white" opacity="0.35" />
        {/* lower windshield panel */}
        <path d="M126 36 Q120 40 122 50 Q130 46 138 44 Q146 42 150 44 Q144 36 126 36 Z" fill="#7eceff" opacity="0.55" />

        {/* ── SIDE CABIN WINDOW ── */}
        <ellipse cx="100" cy="56" rx="15" ry="11" fill="#7eceff" opacity="0.72" />
        <ellipse cx="98" cy="54" rx="7" ry="5" fill="white" opacity="0.22" />
        <ellipse cx="100" cy="56" rx="15" ry="11" fill="none" stroke="#091828" strokeWidth="1.5" />

        {/* ── DOOR PANEL LINES ── */}
        <path d="M76 42 Q78 76 80 84" stroke="#091828" strokeWidth="1.2" opacity="0.45" />
        <path d="M82 40 Q84 76 86 84" stroke="#091828" strokeWidth="0.8" opacity="0.3" />

        {/* ── ENGINE COWLING ── */}
        <rect x="60" y="28" width="32" height="14" rx="6" fill="#0a1828" />
        <rect x="64" y="31" width="9" height="8" rx="2" fill="#112240" />
        <rect x="76" y="31" width="9" height="8" rx="2" fill="#112240" />
        {/* exhaust ports */}
        <ellipse cx="66" cy="29" rx="3" ry="2" fill="#050e1c" />
        <ellipse cx="78" cy="29" rx="3" ry="2" fill="#050e1c" />

        {/* ── ROTOR MAST ── */}
        <rect x="90" y="20" width="8" height="14" rx="2" fill="#091828" />
        <ellipse cx="94" cy="20" rx="6" ry="3.5" fill="#112240" />
        {/* mast collar -->*/}
        <rect x="88" y="28" width="12" height="5" rx="2" fill="#0a1828" />

        {/* ── SKIDS ── */}
        {/* front strut */}
        <line x1="76" y1="88" x2="72" y2="106" stroke="#091828" strokeWidth="3.5" strokeLinecap="round" />
        {/* mid strut */}
        <line x1="118" y1="82" x2="116" y2="106" stroke="#091828" strokeWidth="3.5" strokeLinecap="round" />
        {/* rear strut */}
        <line x1="140" y1="80" x2="140" y2="106" stroke="#091828" strokeWidth="3.5" strokeLinecap="round" />
        {/* front skid bar */}
        <path d="M62 106 Q100 111 146 106" stroke="#0a1828" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        {/* rear skid bar */}
        <path d="M60 113 Q100 118 148 113" stroke="#091828" strokeWidth="4" strokeLinecap="round" fill="none" />

        {/* ── TAIL ROTOR HUB ── */}
        <circle cx="6" cy="70" r="4" fill="#091828" stroke="#1a3a6e" strokeWidth="1.5" />

        {/* ── PANEL RIVETS / DETAIL LINES ── */}
        <path d="M50 62 L62 60" stroke="#2563a8" strokeWidth="0.8" opacity="0.5" />
        <path d="M50 67 L62 66" stroke="#2563a8" strokeWidth="0.8" opacity="0.5" />
        <path d="M50 72 L62 71" stroke="#2563a8" strokeWidth="0.8" opacity="0.35" />
        {/* panel rivets */}
        {[58,72,86,100,114,128].map((x,i) => (
          <circle key={i} cx={x} cy={82} r="1.5" fill="#0a1828" opacity="0.6" />
        ))}
        {/* ID stripe */}
        <rect x="86" y="60" width="30" height="9" rx="2" fill="white" opacity="0.08" />
      </svg>

      {/* ── MAIN ROTOR (animated) ── */}
      <div style={{
        position: "absolute", top: 6, left: "50%",
        transform: "translateX(-46%)",
        width: 200, height: 10,
        pointerEvents: "none",
      }}>
        {[0, 90].map((deg, i) => (
          <div key={i} style={{
            position: "absolute",
            width: 200, height: 8, top: 1, left: 0,
            background: "linear-gradient(90deg, rgba(71,85,105,0.6) 0%, #cbd5e1 40%, #e2e8f0 50%, #cbd5e1 60%, rgba(71,85,105,0.6) 100%)",
            borderRadius: 5,
            transform: `rotate(${deg}deg)`,
            transformOrigin: "center center",
            animation: "rotorSpin 0.3s linear infinite",
            boxShadow: "0 3px 10px rgba(0,0,0,0.4)",
          }} />
        ))}
        {/* rotor disc blur */}
        <div style={{
          position: "absolute", width: 200, height: 200,
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(203,213,225,0.18) 20%, transparent 68%)",
        }} />
        {/* hub cap */}
        <div style={{
          position: "absolute", width: 18, height: 18,
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: "radial-gradient(circle at 40% 35%, #334155, #0f172a)",
          border: "2px solid #475569",
          boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
        }} />
      </div>

      {/* ── TAIL ROTOR (animated) ── */}
      <div style={{
        position: "absolute", top: 30, left: -8,
        width: 38, height: 38,
        pointerEvents: "none",
      }}>
        {[0, 90].map((deg, i) => (
          <div key={i} style={{
            position: "absolute",
            width: 6, height: 36, top: 1, left: 16,
            background: "linear-gradient(180deg, rgba(100,116,139,0.7), #cbd5e1, rgba(100,116,139,0.7))",
            borderRadius: 4,
            transform: `rotate(${deg}deg)`,
            transformOrigin: "center center",
            animation: "tailRotorSpin 0.18s linear infinite",
            boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
          }} />
        ))}
      </div>

      {/* ── EXHAUST HEAT ── */}
      <div style={{
        position: "absolute", top: 18, left: 60,
        width: 22, height: 18,
        background: "radial-gradient(ellipse, rgba(251,191,36,0.5), rgba(251,146,60,0.2), transparent)",
        borderRadius: "50%",
        animation: "heatPulse 0.45s ease-in-out infinite alternate",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", top: 18, left: 74,
        width: 16, height: 14,
        background: "radial-gradient(ellipse, rgba(251,191,36,0.4), transparent)",
        borderRadius: "50%",
        animation: "heatPulse 0.55s ease-in-out infinite alternate",
        animationDelay: "0.2s",
        pointerEvents: "none",
      }} />
    </div>
  );
}

// ── Cloud component ──────────────────────────────────────────────────────────
function Cloud({ cloud }) {
  return (
    <div style={{
      position: "absolute",
      left: `${cloud.x}%`,
      top: `${cloud.y}%`,
      transform: "translate(-50%, -50%)",
      userSelect: "none",
      pointerEvents: "none",
    }}>
      <svg width="178" height="108" viewBox="0 0 178 108" fill="none">
        <defs>
          <filter id={`cs-${cloud.id}`} x="-25%" y="-25%" width="150%" height="175%">
            <feDropShadow dx="0" dy="7" stdDeviation="8" floodColor="#1e3a8a" floodOpacity="0.22" />
          </filter>
          <linearGradient id={`cg-${cloud.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>
        </defs>
        {/* main cloud body */}
        <path
          d="M150 58C150 74 132 88 108 88H58C32 88 10 70 10 46C10 22 32 6 58 6C73 6 86 13 94 24C102 18 112 15 122 15C142 15 160 31 163 52C172 54 177 63 175 72C173 82 163 90 150 92Z"
          fill={`url(#cg-${cloud.id})`}
          filter={`url(#cs-${cloud.id})`}
        />
        {/* puff highlights */}
        <ellipse cx="68" cy="56" rx="26" ry="18" fill="white" opacity="0.55" />
        <ellipse cx="120" cy="48" rx="20" ry="14" fill="white" opacity="0.45" />
        <ellipse cx="88" cy="30" rx="16" ry="12" fill="white" opacity="0.4" />
        {/* top sheen */}
        <path d="M58 8 Q90 2 118 14 Q90 6 58 8 Z" fill="white" opacity="0.6" />
      </svg>
      {/* UPPERCASE letter — always uppercase */}
      <span style={{
        position: "absolute", inset: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 54, fontWeight: 900,
        color: "#1e3a8a",
        fontFamily: "'Nunito', sans-serif",
        textShadow: "0 2px 10px rgba(30,58,138,0.3)",
        letterSpacing: "-1px",
      }}>
        {cloud.letter.toUpperCase()}
      </span>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [gameState, setGameState] = useState("start");
  const [targetLetter, setTargetLetter] = useState("");
  const [clouds, setClouds] = useState([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [timer, setTimer] = useState(3);
  const [planeY, setPlaneY] = useState(50);
  const [targetPlaneY, setTargetPlaneY] = useState(50);
  const [lastResult, setLastResult] = useState(null);
  const [feedback, setFeedback] = useState(false);

  const livesRef = useRef(3);
  const targetLetterRef = useRef("");
  const scoreRef = useRef(0);
  const upPressed = useRef(false);
  const downPressed = useRef(false);
  const planeYRef = useRef(50);
  const targetPlaneYRef = useRef(50);
  const feedbackRef = useRef(false);
  const holdUp = useRef(false);
  const holdDown = useRef(false);
  const animFrameRef = useRef(null);

  useEffect(() => { targetLetterRef.current = targetLetter; }, [targetLetter]);
  useEffect(() => { livesRef.current = lives; }, [lives]);
  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { feedbackRef.current = feedback; }, [feedback]);

  // rAF smooth movement
  useEffect(() => {
    const loop = () => {
      const next = planeYRef.current + (targetPlaneYRef.current - planeYRef.current) * 0.1;
      planeYRef.current = next;
      setPlaneY(next);
      animFrameRef.current = requestAnimationFrame(loop);
    };
    animFrameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  // Keyboard
  useEffect(() => {
    const dn = (e) => {
      if (e.key === "ArrowUp") { e.preventDefault(); upPressed.current = true; }
      if (e.key === "ArrowDown") { e.preventDefault(); downPressed.current = true; }
    };
    const up = (e) => {
      if (e.key === "ArrowUp") upPressed.current = false;
      if (e.key === "ArrowDown") downPressed.current = false;
    };
    window.addEventListener("keydown", dn);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", dn); window.removeEventListener("keyup", up); };
  }, []);

  // Movement tick
  useEffect(() => {
    const iv = setInterval(() => {
      if (upPressed.current || holdUp.current) {
        targetPlaneYRef.current = Math.max(12, targetPlaneYRef.current - 1.7);
        setTargetPlaneY(targetPlaneYRef.current);
      }
      if (downPressed.current || holdDown.current) {
        targetPlaneYRef.current = Math.min(90, targetPlaneYRef.current + 1.7);
        setTargetPlaneY(targetPlaneYRef.current);
      }
    }, 16);
    return () => clearInterval(iv);
  }, []);

  const triggerCorrect = useCallback(() => {
    if (feedbackRef.current) return;
    feedbackRef.current = true;
    setFeedback(true);
    setLastResult("correct");
    setScore((s) => { scoreRef.current = s + 1; return s + 1; });
    setTimeout(() => {
      feedbackRef.current = false;
      setFeedback(false);
      setGameState("playing");
      startRound();
    }, 1600);
  }, []);

  const triggerWrong = useCallback(() => {
    if (feedbackRef.current) return;
    feedbackRef.current = true;
    setFeedback(true);
    setLastResult("wrong");
    setLives((l) => {
      const next = l - 1;
      livesRef.current = next;
      if (next <= 0) {
        setTimeout(() => setGameState("end"), 1400);
      } else {
        setTimeout(() => {
          feedbackRef.current = false;
          setFeedback(false);
          setGameState("playing");
          startRound();
        }, 1400);
      }
      return next;
    });
  }, []);

  const startRound = useCallback(() => {
    const char = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    setTargetLetter(char);
    targetLetterRef.current = char;
    const correct = char.toLowerCase();
    const distractors = [];
    while (distractors.length < CLOUD_COUNT - 1) {
      const d = ALPHABET[Math.floor(Math.random() * ALPHABET.length)].toLowerCase();
      if (d !== correct && !distractors.includes(d)) distractors.push(d);
    }
    const spd = 0.28 + scoreRef.current * 0.012;
    const newClouds = [correct, ...distractors]
      .sort(() => Math.random() - 0.5)
      .map((val, i) => ({
        id: `${Date.now()}-${i}`,
        letter: val,
        x: 114 + i * 22,
        y: 15 + Math.random() * 70,
        speed: spd,
      }));
    setClouds(newClouds);
  }, []);

  // Cloud movement + miss
  useEffect(() => {
    if (gameState !== "playing") return;
    const iv = setInterval(() => {
      setClouds((prev) => {
        const updated = prev.map((c) => ({ ...c, x: c.x - c.speed }));
        const correctCloud = updated.find((c) => c.letter === targetLetterRef.current.toLowerCase());
        if (correctCloud && correctCloud.x < -16) { triggerWrong(); return []; }
        return updated;
      });
    }, 16);
    return () => clearInterval(iv);
  }, [gameState, triggerWrong]);

  // Collision (heli at ~20% x)
  useEffect(() => {
    if (gameState !== "playing") return;
    const iv = setInterval(() => {
      if (feedbackRef.current) return;
      const hx = 20, hy = planeYRef.current;
      setClouds((prev) => {
        for (const cloud of prev) {
          if (Math.abs(cloud.x - hx) < 11 && Math.abs(cloud.y - hy) < 13) {
            if (cloud.letter === targetLetterRef.current.toLowerCase()) triggerCorrect();
            else triggerWrong();
            return [];
          }
        }
        return prev;
      });
    }, 24);
    return () => clearInterval(iv);
  }, [gameState, triggerCorrect, triggerWrong]);

  // Countdown
  useEffect(() => {
    if (gameState !== "countdown") return;
    if (timer > 0) {
      const t = setTimeout(() => setTimer((v) => v - 1), 1000);
      return () => clearTimeout(t);
    } else {
      setGameState("playing");
      startRound();
    }
  }, [gameState, timer, startRound]);

  const startNewGame = () => {
    setScore(0); scoreRef.current = 0;
    setLives(3); livesRef.current = 3;
    setTimer(3);
    setFeedback(false); feedbackRef.current = false;
    setLastResult(null); setClouds([]);
    setGameState("countdown");
  };

  const tilt = Math.max(-16, Math.min(16, (targetPlaneY - planeY) * 0.4));

  return (
    <div className="w-full h-screen overflow-hidden relative select-none"
      style={{ background: "linear-gradient(175deg, #060e22 0%, #0d2a55 38%, #1358a8 68%, #4896d8 100%)", fontFamily: "'Nunito', sans-serif", cursor: "none" }}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap" rel="stylesheet" />

      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(45)].map((_, i) => (
          <div key={i} style={{
            position: "absolute", borderRadius: "50%", background: "white",
            width: 1.5 + (i % 3) * 0.8, height: 1.5 + (i % 3) * 0.8,
            top: `${(i * 6.9) % 48}%`, left: `${(i * 13.1) % 100}%`,
            opacity: 0.3 + (i % 5) * 0.12,
            animation: `starTwinkle ${2 + (i % 5)}s ease-in-out infinite`,
            animationDelay: `${(i * 0.27) % 4}s`,
          }} />
        ))}
      </div>

      {/* Horizon glow */}
      <div style={{ position: "absolute", bottom: "28%", left: 0, right: 0, height: 100, background: "linear-gradient(to top, rgba(72,150,216,0.22), transparent)", pointerEvents: "none" }} />

      {/* City */}
      <div className="absolute bottom-0 w-full flex items-end pointer-events-none" style={{ opacity: 0.72 }}>
        {[...Array(20)].map((_, i) => {
          const h = 45 + Math.abs(Math.sin(i * 1.3)) * 90;
          return (
            <div key={i} style={{ flex: 1, height: h, background: "linear-gradient(to top, #030810, #07121f)", borderTop: "1px solid rgba(255,255,255,0.05)", borderLeft: "1px solid rgba(255,255,255,0.03)", borderRadius: "3px 3px 0 0", position: "relative", overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, padding: 3, marginTop: 4 }}>
                {[...Array(8)].map((_, j) => (
                  <div key={j} style={{ width: "100%", aspectRatio: "1", background: Math.sin(i * 2.1 + j * 1.3) > 0.15 ? "rgba(253,224,71,0.9)" : "rgba(7,18,31,0.9)", borderRadius: 1, boxShadow: Math.sin(i * 2.1 + j * 1.3) > 0.15 ? "0 0 5px rgba(253,224,71,0.4)" : "none" }} />
                ))}
              </div>
              {i % 5 === 0 && <div style={{ position: "absolute", top: -12, left: "50%", width: 2, height: 12, background: "#030810" }} />}
            </div>
          );
        })}
      </div>

      {/* Header */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 50, background: "rgba(3,10,28,0.9)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "10px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.06)", borderRadius: 16, padding: "8px 20px", border: "1px solid rgba(255,255,255,0.09)" }}>
          <Trophy size={24} color="#facc15" />
          <span style={{ fontSize: 30, fontWeight: 900, color: "white" }}>{score}</span>
        </div>
        <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", textAlign: "center" }}>
          <div style={{ fontSize: 10, fontWeight: 900, textTransform: "uppercase", letterSpacing: 3, color: "rgba(255,255,255,0.45)", marginBottom: 2 }}>Catch This Letter</div>
          <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1, background: "linear-gradient(135deg, #ffffff 40%, #93c5fd)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", filter: "drop-shadow(0 0 22px rgba(147,197,253,0.65))" }}>
            {(gameState === "playing" || feedback) ? targetLetter : gameState === "countdown" ? "—" : "—"}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {[...Array(3)].map((_, i) => (
            <Heart key={i} size={30} fill={i < lives ? "#ef4444" : "rgba(255,255,255,0.09)"} color={i < lives ? "#ef4444" : "rgba(255,255,255,0.09)"} style={{ filter: i < lives ? "drop-shadow(0 0 8px rgba(239,68,68,0.7))" : "none", transition: "all 0.3s" }} />
          ))}
        </div>
      </div>

      {/* Helicopter */}
      <div style={{ position: "absolute", left: "10%", top: `${planeY}%`, transform: `translateY(-50%) rotate(${tilt}deg)`, transition: "transform 0.1s linear", zIndex: 40, pointerEvents: "none" }}>
        <RealisticHelicopter />
        {/* Wake trail */}
        <div style={{ position: "absolute", right: "102%", top: "45%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 5 }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{ width: 7 + i * 4, height: 7 + i * 4, borderRadius: "50%", background: `rgba(255,255,255,${0.3 - i * 0.04})`, filter: "blur(2px)", animation: `wakeFloat ${0.6 + i * 0.1}s ease-in-out infinite alternate`, animationDelay: `${i * 0.08}s` }} />
          ))}
        </div>
      </div>

      {/* Clouds */}
      {(gameState === "playing" || feedback) && clouds.map((c) => <Cloud key={c.id} cloud={c} />)}

      {/* UP/DOWN Buttons */}
      <div style={{ position: "absolute", left: 18, bottom: 90, zIndex: 50, display: "flex", flexDirection: "column", gap: 10 }}>
        {[
          { icon: <ChevronUp size={42} strokeWidth={3} color="#1e40af" />, ref: holdUp },
          { icon: <ChevronDown size={42} strokeWidth={3} color="#1e40af" />, ref: holdDown },
        ].map(({ icon, ref }, idx) => (
          <button key={idx}
            onPointerDown={() => { ref.current = true; }}
            onPointerUp={() => { ref.current = false; }}
            onPointerLeave={() => { ref.current = false; }}
            style={{ width: 70, height: 70, background: "rgba(255,255,255,0.94)", border: "3px solid #3b82f6", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 0 #1e3a8a, 0 10px 22px rgba(0,0,0,0.4)", cursor: "pointer", touchAction: "none", userSelect: "none" }}>
            {icon}
          </button>
        ))}
      </div>

      {/* Countdown */}
      {gameState === "countdown" && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(3,10,28,0.78)", backdropFilter: "blur(10px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 60 }}>
          <div style={{ fontSize: 210, fontWeight: 900, lineHeight: 1, background: "linear-gradient(135deg, #fff, #93c5fd)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "countPop 0.9s ease-out infinite", filter: "drop-shadow(0 0 45px rgba(147,197,253,0.55))" }}>
            {timer > 0 ? timer : "GO!"}
          </div>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 20, fontWeight: 800, marginTop: 12, letterSpacing: 4, textTransform: "uppercase" }}>Get Ready to Fly!</p>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, fontWeight: 700, marginTop: 6 }}>↑ ↓ buttons or Arrow Keys to move</p>
        </div>
      )}

      {/* Correct feedback */}
      {feedback && lastResult === "correct" && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 55, pointerEvents: "none" }}>
          <div style={{ textAlign: "center", position: "relative" }}>
            <div style={{ fontSize: 100, fontWeight: 900, background: "linear-gradient(135deg, #fde047, #fb923c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "bounceUp 0.38s ease infinite alternate", filter: "drop-shadow(0 0 30px rgba(251,146,60,0.65))" }}>AWESOME!</div>
            {[...Array(12)].map((_, i) => (
              <div key={i} style={{ position: "absolute", fontSize: 38, left: `${5 + Math.random() * 90}%`, top: `${5 + Math.random() * 90}%`, animation: "sparkle 1.2s ease-out forwards", animationDelay: `${Math.random() * 0.9}s` }}>
                {["✨", "⭐", "🌟", "💫"][i % 4]}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Wrong feedback */}
      {feedback && lastResult === "wrong" && (
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 55, pointerEvents: "none" }}>
          <div style={{ fontSize: 112, fontWeight: 900, color: "#ef4444", animation: "shake 0.55s both", filter: "drop-shadow(0 0 22px rgba(239,68,68,0.55))" }}>OOPS!</div>
          <div style={{ fontSize: 60, marginTop: 8, animation: "bounceUp 0.32s ease infinite alternate" }}>😿</div>
          <div style={{ color: "white", fontSize: 26, fontWeight: 800, marginTop: 14, opacity: 0.88 }}>Try again, Pilot!</div>
        </div>
      )}

      {/* Start screen */}
      {gameState === "start" && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(3,10,28,0.93)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 70, padding: 24 }}>
          <div style={{ background: "linear-gradient(145deg, #ffffff, #f0f9ff)", padding: "50px 46px", borderRadius: 48, boxShadow: "0 36px 80px rgba(0,0,0,0.55), 0 0 0 2px rgba(147,197,253,0.35)", textAlign: "center", maxWidth: 440, animation: "popIn 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards" }}>
            <div style={{ fontSize: 70, marginBottom: 6 }}>🚁</div>
            <h1 style={{ fontSize: 54, fontWeight: 900, color: "#0f172a", margin: "0 0 8px", letterSpacing: -2 }}>SKY PILOT</h1>
            <p style={{ color: "#475569", fontSize: 16, fontWeight: 700, lineHeight: 1.65, marginBottom: 20 }}>
              Fly your helicopter into the cloud showing the <span style={{ color: "#1d4ed8" }}>correct UPPERCASE letter!</span>
            </p>
            <div style={{ background: "#eff6ff", borderRadius: 20, padding: "14px 20px", marginBottom: 32, textAlign: "left", fontSize: 14, fontWeight: 700, color: "#1e40af", lineHeight: 2.1 }}>
              <div>🎮 Hold <kbd style={{ background: "white", padding: "2px 8px", borderRadius: 6, border: "1px solid #bfdbfe" }}>↑</kbd> <kbd style={{ background: "white", padding: "2px 8px", borderRadius: 6, border: "1px solid #bfdbfe" }}>↓</kbd> or Arrow Keys to fly</div>
              <div>☁️ Fly INTO the matching cloud to score</div>
              <div>❤️ 3 lives — missing the cloud costs a life!</div>
            </div>
            <button onClick={startNewGame}
              onMouseDown={(e) => { e.currentTarget.style.transform = "translateY(4px)"; e.currentTarget.style.boxShadow = "0 3px 0 #1e3a8a, 0 5px 12px rgba(37,99,235,0.35)"; }}
              onMouseUp={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 8px 0 #1e3a8a, 0 12px 24px rgba(37,99,235,0.4)"; }}
              style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", color: "white", fontSize: 26, fontWeight: 900, padding: "18px 52px", borderRadius: 28, border: "none", cursor: "pointer", boxShadow: "0 8px 0 #1e3a8a, 0 12px 24px rgba(37,99,235,0.4)", letterSpacing: 0.5, transition: "all 0.1s" }}>
              START FLYING! 🚀
            </button>
          </div>
        </div>
      )}

      {/* Game Over */}
      {gameState === "end" && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(2,6,18,0.94)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 70 }}>
          <div style={{ background: "white", padding: "52px 46px", borderRadius: 48, boxShadow: "0 36px 80px rgba(0,0,0,0.65)", textAlign: "center", maxWidth: 400, animation: "popIn 0.55s cubic-bezier(0.34,1.56,0.64,1) forwards" }}>
            <div style={{ fontSize: 80, marginBottom: 8 }}>🏆</div>
            <h1 style={{ fontSize: 46, fontWeight: 900, color: "#0f172a", margin: "0 0 12px" }}>Amazing Pilot!</h1>
            <p style={{ fontSize: 20, fontWeight: 700, color: "#475569", marginBottom: 36 }}>
              You matched <span style={{ fontSize: 52, fontWeight: 900, color: "#f59e0b" }}>{score}</span> letters!
            </p>
            <button onClick={startNewGame}
              style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", color: "white", fontSize: 22, fontWeight: 900, padding: "16px 44px", borderRadius: 50, border: "none", cursor: "pointer", boxShadow: "0 6px 0 #1e3a8a, 0 10px 20px rgba(37,99,235,0.4)", display: "flex", alignItems: "center", gap: 12, margin: "0 auto" }}>
              <RefreshCcw size={28} /> PLAY AGAIN
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes rotorSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes tailRotorSpin { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
        @keyframes heatPulse { from { opacity: 0.25; transform: scale(0.75); } to { opacity: 0.85; transform: scale(1.4); } }
        @keyframes wakeFloat { from { transform: translateX(0) scale(1); opacity: 0.55; } to { transform: translateX(-8px) scale(1.2); opacity: 0.15; } }
        @keyframes starTwinkle { 0%,100% { opacity: 0.15; } 50% { opacity: 0.95; } }
        @keyframes countPop { 0% { transform: scale(0.75); opacity: 0.5; } 50% { transform: scale(1.06); opacity: 1; } 100% { transform: scale(1); opacity: 0.85; } }
        @keyframes bounceUp { from { transform: translateY(0); } to { transform: translateY(-14px); } }
        @keyframes sparkle { 0%,100% { opacity: 0; transform: scale(0.2) rotate(0deg); } 50% { opacity: 1; transform: scale(1.5) rotate(180deg); } }
        @keyframes shake { 0%,100% { transform: translateX(0); } 15%,45%,75% { transform: translateX(-18px); } 30%,60%,90% { transform: translateX(18px); } }
        @keyframes popIn { 0% { transform: scale(0.3); opacity: 0; } 60% { transform: scale(1.08); } 100% { transform: scale(1); opacity: 1; } }
      `}</style>
    </div>
  );
}