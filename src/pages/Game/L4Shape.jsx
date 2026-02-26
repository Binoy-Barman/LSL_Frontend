import React, { useState, useEffect, useCallback, useRef } from "react";
import { 
  Sparkles, 
  Wand2, 
  Trophy, 
  RefreshCcw, 
  Heart, 
  Star, 
  Circle, 
  Square, 
  Triangle, 
  Hexagon, 
  Diamond,
  Zap,
  Waves,
  Trees,
  Rocket,
  Timer,
  Volume2
} from "lucide-react";

// --- Configuration ---
const COLORS = [
  { name: "Red", value: "#FF4757", light: "#FF6B81" },
  { name: "Blue", value: "#1E90FF", light: "#70A1FF" },
  { name: "Green", value: "#2ED573", light: "#7BED9F" },
  { name: "Yellow", value: "#ECCC68", light: "#F1F2F6" },
  { name: "Purple", value: "#BE2EDD", light: "#D6A2E8" },
  { name: "Orange", value: "#FFA502", light: "#FF7F50" }
];

const SHAPES = [
  { name: "Ziggy the Star", type: "Star", icon: Star },
  { name: "Bubbles the Circle", type: "Circle", icon: Circle },
  { name: "Boxy the Square", type: "Square", icon: Square },
  { name: "Pointy the Triangle", type: "Triangle", icon: Triangle },
  { name: "Rocky the Hexagon", type: "Hexagon", icon: Hexagon },
  { name: "Sparky the Diamond", type: "Diamond", icon: Diamond }
];

const THEMES = [
  { name: "Magic Forest", icon: Trees, bg: "bg-emerald-50", accent: "text-emerald-600", dark: false },
  { name: "Deep Sea", icon: Waves, bg: "bg-blue-50", accent: "text-blue-600", dark: false },
  { name: "Space Galaxy", icon: Rocket, bg: "bg-indigo-950", accent: "text-purple-400", dark: true },
  { name: "Cloud Kingdom", icon: Sparkles, bg: "bg-cyan-50", accent: "text-cyan-600", dark: false }
];

// --- Procedural Audio (Web Audio API) ---
const playSound = (type) => {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === 'pop') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.5, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } else if (type === 'boing') {
    osc.type = 'square';
    osc.frequency.setValueAtTime(150, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } else if (type === 'growl') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(60, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(40, ctx.currentTime + 0.5);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.5);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  }
};

const Particle = ({ x, y, color, onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div 
      className="absolute pointer-events-none animate-bounce"
      style={{ left: x, top: y, color: color, fontSize: '24px' }}
    >
      💰
    </div>
  );
};

// --- Main Component ---
export default function L4Shape() {
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [quest, setQuest] = useState({ color: null, shape: null });
  const [items, setItems] = useState([]);
  const [particles, setParticles] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [themeIndex, setThemeIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [wizardHappiness, setWizardHappiness] = useState(50); // 0 to 100
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const currentTheme = THEMES[themeIndex];

  const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // Initialize Items with Googly Eye data and movement
  const generateItems = useCallback(() => {
    const newItems = Array.from({ length: 4 + level }, (_, i) => ({
      id: Math.random(),
      color: getRandom(COLORS),
      shape: getRandom(SHAPES),
      x: Math.random() * 80 + 10,
      y: Math.random() * 45 + 35, // Adjusted y range to start lower, leaving room for wizard UI
      scale: 0.9 + Math.random() * 0.4,
      rotation: Math.random() * 360,
      driftX: (Math.random() - 0.5) * 0.3,
      driftY: (Math.random() - 0.5) * 0.3,
      wiggleType: getRandom(['spin', 'bounce', 'float'])
    }));
    setItems(newItems);

    const target = getRandom(newItems);
    setQuest({ color: target.color, shape: target.shape });
    setTimeLeft(Math.max(5, 15 - level));
  }, [level]);

  useEffect(() => {
    generateItems();
  }, [generateItems]);

  // Handle Timer & Dragon Growls
  useEffect(() => {
    if (timeLeft <= 0) {
      playSound('boing');
      setFeedback({ type: 'error', text: "The Dragon woke up! ZZZ!" });
      setWizardHappiness(h => Math.max(0, h - 20));
      setTimeout(() => {
        setFeedback(null);
        generateItems();
      }, 1500);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
      if (timeLeft < 5) playSound('growl');
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, generateItems]);

  // Handle Item Drift (Living Items)
  useEffect(() => {
    const driftInterval = setInterval(() => {
      setItems(prev => prev.map(item => ({
        ...item,
        x: Math.max(5, Math.min(95, item.x + item.driftX)),
        y: Math.max(30, Math.min(85, item.y + item.driftY)), // Clamp y higher to stay out of top UI
      })));
    }, 50);
    return () => clearInterval(driftInterval);
  }, []);

  const handleItemClick = (item, e) => {
    const isMatch = item.color.name === quest.color.name && item.shape.type === quest.shape.type;

    if (isMatch) {
      playSound('pop');
      const newParticle = { id: Date.now(), x: e.clientX, y: e.clientY, color: item.color.value };
      setParticles(prev => [...prev, newParticle]);

      setFeedback({ type: 'success', text: "Magical Pop!" });
      setScore(s => s + 10);
      setWizardHappiness(h => Math.min(100, h + 15));
      
      if (score > 0 && (score + 10) % 50 === 0) {
        setLevel(l => l + 1);
        setThemeIndex((themeIndex + 1) % THEMES.length);
      }

      setTimeout(() => {
        setFeedback(null);
        generateItems();
      }, 800);
    } else {
      playSound('boing');
      setFeedback({ type: 'error', text: "Sneezed!" });
      setWizardHappiness(h => Math.max(0, h - 10));
      setTimeout(() => setFeedback(null), 800);
    }
  };

  return (
    <div 
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
      className={`w-full h-screen ${currentTheme.bg} flex flex-col items-center justify-between p-4 overflow-hidden transition-all duration-1000`}
    >
      
      {/* Header Info (Z-Index 50 to stay on top, but margin-bottom to push wizard down) */}
      <div className="w-full max-w-4xl flex justify-between items-center p-4 bg-white/90 backdrop-blur-md rounded-[2rem] shadow-2xl z-50 border-b-4 border-black/10 relative">
        <div className="flex items-center gap-4">
          <div className="bg-yellow-400 p-3 rounded-2xl shadow-[0_4px_0_#d97706] animate-bounce">
            <Trophy className="text-white" size={24} />
          </div>
          <div className="text-2xl font-black text-gray-800 tracking-tighter">
            {score} <span className="text-sm text-gray-400">Coins</span>
          </div>
        </div>

        <div className={`flex flex-col items-center px-6 py-1 rounded-full border-2 ${timeLeft < 5 ? 'border-red-500 bg-red-50 animate-pulse' : 'border-gray-200'}`}>
          <div className="flex items-center gap-2 text-xl font-black text-gray-700">
            <Timer size={20} className={timeLeft < 5 ? 'text-red-500' : 'text-blue-500'} />
            {timeLeft}s
          </div>
          <p className="text-[10px] uppercase font-bold text-gray-400 text-center">Before Dragon wakes!</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-black text-gray-400 uppercase tracking-tighter">Level {level}</p>
            <p className={`font-black ${currentTheme.accent} whitespace-nowrap`}>{currentTheme.name}</p>
          </div>
          <currentTheme.icon size={32} className={currentTheme.accent} />
        </div>
      </div>

      {/* The Story Quest (Wizard & Speech Bubble) - Increased margin-top to prevent overlap */}
      <div className="relative mt-24 flex flex-col items-center z-40">
        {/* Speech Bubble */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 bg-white p-5 rounded-3xl shadow-2xl border-4 border-indigo-500 w-[320px] text-center animate-bounce-slow">
          <p className="text-xs font-bold text-gray-400 italic mb-1 uppercase tracking-widest">Quest Log</p>
          <p className="text-lg font-black text-gray-800 leading-tight">
            "Find the <span style={{ color: quest.color?.value }}>{quest.color?.name} {quest.shape?.name}</span> before the dragon wakes!"
          </p>
          {/* Bubble Tail */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-white border-r-4 border-b-4 border-indigo-500 rotate-45"></div>
        </div>
        
        {/* Wizard Character */}
        <div className="w-44 h-44 transition-all duration-500 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl overflow-visible">
                {/* Wizard Hat */}
                <path d="M10 40 L50 0 L90 40 Z" fill={wizardHappiness > 50 ? "#4338CA" : "#6b7280"} 
                      className={feedback?.type === 'error' ? 'animate-shake origin-bottom' : 'transition-colors duration-500'} />
                
                {/* Wizard Body/Robe */}
                <path d="M20 75 Q50 35 80 75 L85 100 L15 100 Z" fill={wizardHappiness > 70 ? "#F472B6" : "#6366F1"} 
                      className="transition-colors duration-500" />
                
                {/* Face Circle */}
                <circle cx="50" cy="45" r="22" fill="#FFE0BD" stroke="#000" strokeWidth="0.5" />
                
                {/* Eyes */}
                <circle cx="42" cy="42" r={wizardHappiness > 50 ? 3.5 : 2} fill="#000" />
                <circle cx="58" cy="42" r={wizardHappiness > 50 ? 3.5 : 2} fill="#000" />
                
                {/* Mouth */}
                {wizardHappiness > 40 ? (
                  <path d="M40 52 Q50 62 60 52" stroke="black" fill="none" strokeWidth="2.5" strokeLinecap="round" />
                ) : (
                  <path d="M42 58 Q50 50 58 58" stroke="black" fill="none" strokeWidth="2.5" strokeLinecap="round" />
                )}
                
                {/* Beard */}
                <path d="M35 55 Q50 85 65 55 Z" fill="white" />
                
                {/* Magical Stars */}
                {wizardHappiness > 80 && (
                  <>
                    <path d="M20 10 L25 15 M20 15 L25 10" stroke="yellow" strokeWidth="2" className="animate-ping" />
                    <circle cx="85" cy="15" r="2" fill="yellow" className="animate-pulse" />
                    <circle cx="10" cy="25" r="3" fill="cyan" className="animate-bounce" />
                  </>
                )}
            </svg>
        </div>
      </div>

      {/* Play Area (Living Shapes) */}
      <div className="flex-1 w-full max-w-5xl relative cursor-crosshair">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={(e) => handleItemClick(item, e)}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-125 
              ${item.wiggleType === 'bounce' ? 'animate-bounce' : item.wiggleType === 'spin' ? 'hover:rotate-180' : 'floating'}`}
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              transform: `translate(-50%, -50%) scale(${item.scale}) rotate(${item.rotation}deg)`,
              color: item.color.value
            }}
          >
            <div className="relative group">
              {/* The Shape Frame */}
              <div className="relative p-6 rounded-full bg-white/40 backdrop-blur-sm shadow-xl border-4 border-white/50 group-hover:bg-white/60 transition-colors">
                 <item.shape.icon size={64} strokeWidth={4} fill={item.color.value} fillOpacity={0.3} />
                 
                 {/* Googly Eyes following the mouse */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-4 pointer-events-none">
                    <div className="w-5 h-5 bg-white rounded-full border-2 border-black relative overflow-hidden">
                       <div className="w-2.5 h-2.5 bg-black rounded-full absolute" 
                            style={{ 
                              left: `${50 + (mousePos.x - (window.innerWidth*item.x/100))/40}%`,
                              top: `${50 + (mousePos.y - (window.innerHeight*item.y/100))/40}%`,
                              transform: 'translate(-50%, -50%)'
                            }} />
                    </div>
                    <div className="w-5 h-5 bg-white rounded-full border-2 border-black relative overflow-hidden">
                       <div className="w-2.5 h-2.5 bg-black rounded-full absolute" 
                            style={{ 
                              left: `${50 + (mousePos.x - (window.innerWidth*item.x/100))/40}%`,
                              top: `${50 + (mousePos.y - (window.innerHeight*item.y/100))/40}%`,
                              transform: 'translate(-50%, -50%)'
                            }} />
                    </div>
                 </div>

                 {/* Character Name Tag */}
                 <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-[10px] px-3 py-1 rounded-full whitespace-nowrap font-bold z-10">
                   {item.shape.name}
                 </div>
              </div>
            </div>
          </button>
        ))}

        {/* Big Reward / Feedback Overlay */}
        {feedback && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
            <div className={`px-12 py-8 rounded-[3rem] text-4xl font-black shadow-[0_30px_60px_rgba(0,0,0,0.4)] animate-popIn
              ${feedback.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white border-b-8 border-red-700'}`}>
              <div className="flex flex-col items-center gap-2">
                {feedback.type === 'success' ? '💰 +10 COINS!' : '🐸 OOPS!'}
                <span className="text-xl opacity-90 tracking-wide">{feedback.text}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Map */}
      <div className="w-full max-w-2xl px-10 py-5 bg-white/50 backdrop-blur-md rounded-full border-2 border-white/60 flex justify-between items-center mb-6 shadow-lg z-50">
        {THEMES.map((t, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 
                 ${i <= themeIndex ? 'bg-indigo-600 text-white scale-110 shadow-lg' : 'bg-gray-200 text-gray-400 opacity-60'}`}>
              <t.icon size={22} />
            </div>
            {i < THEMES.length - 1 && (
              <div className={`h-1.5 w-12 rounded-full transition-all duration-500 ${i < themeIndex ? 'bg-indigo-400' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Particle Effects */}
      {particles.map(p => (
        <Particle 
          key={p.id} 
          x={p.x} 
          y={p.y} 
          color={p.color} 
          onComplete={() => setParticles(prev => prev.filter(x => x.id !== p.id))} 
        />
      ))}

      <style>{`
        @keyframes popIn {
          0% { transform: scale(0.3) rotate(-15deg); opacity: 0; }
          70% { transform: scale(1.1) rotate(5deg); opacity: 1; }
          100% { transform: scale(1) rotate(0); opacity: 1; }
        }
        @keyframes shake {
          0%, 100% { transform: rotate(0); }
          25% { transform: rotate(-8deg); }
          75% { transform: rotate(8deg); }
        }
        @keyframes bounceSlow {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, -10px); }
        }
        .animate-popIn { animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        .animate-shake { animation: shake 0.15s linear infinite; }
        .animate-bounce-slow { animation: bounceSlow 3s ease-in-out infinite; }
        
        body { user-select: none; touch-action: manipulation; }

        .floating {
          animation: float 4s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0) rotate(0deg); }
          50% { transform: translate(-50%, -50%) translateY(-25px) rotate(5deg); }
        }
      `}</style>
    </div>
  );
}