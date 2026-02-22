import React, { useState, useEffect } from "react";
import { Sparkles, RefreshCcw, Diamond, Heart, Hexagon, Circle, Pentagon, Square, Star, Triangle } from "lucide-react";
import { shapeSounds } from "../../assets/Shape_sound/shapeSounds";

// 🔊 Sound Config
const SHAPE_SOUNDS = {
  diamond: shapeSounds.diamond,
  heart: shapeSounds.heart,
  hexagon: shapeSounds.hexagaon, // Matches your typo in the import if applicable
  oval: shapeSounds.oval,
  pentagon: shapeSounds.pentagon,
  rectangle: shapeSounds.rectangle,
  star: shapeSounds.star,
  triangle: shapeSounds.triangle,
};

const SHAPES_CONFIG = [
  { id: 1, type: "diamond", color: "#FF4757", icon: Diamond, label: "Diamond" },
  { id: 2, type: "heart", color: "#1E90FF", icon: Heart, label: "Heart" },
  { id: 3, type: "hexagon", color: "#2ED573", icon: Hexagon, label: "Hexagon" },
  { id: 4, type: "oval", color: "#FFA502", icon: Circle, label: "Oval" },
  { id: 5, type: "pentagon", color: "#BE2EDD", icon: Pentagon, label: "Pentagon" },
  { id: 6, type: "rectangle", color: "#00CEC9", icon: Square, label: "Rectangle" },
  { id: 7, type: "star", color: "#FFD32A", icon: Star, label: "Star" },
  { id: 8, type: "triangle", color: "#FF6B81", icon: Triangle, label: "Triangle" },
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const getDimensions = (type) => {
  if (["oval", "rectangle"].includes(type)) return { width: "130px", height: "90px" };
  return { width: "100px", height: "100px" };
};

const getTargetDimensions = (type) => {
  if (["oval", "rectangle"].includes(type)) return { width: "140px", height: "100px" };
  return { width: "110px", height: "110px" };
};

const getBorderRadius = (type) => {
  if (type === "oval") return "50%";
  if (type === "rectangle") return "16px";
  return "0";
};

const getClipPath = (type) => {
  switch (type) {
    case "diamond": return "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)";
    case "heart": return "polygon(50% 5%, 80% 0%, 100% 20%, 100% 45%, 92% 60%, 50% 95%, 8% 60%, 0% 45%, 0% 20%, 20% 0%)";
    case "hexagon": return "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";
    case "pentagon": return "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)";
    case "triangle": return "polygon(50% 0%, 100% 100%, 0% 100%)";
    case "star": return "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
    default: return undefined;
  }
};

const L3Shape = () => {
  const [shapes, setShapes] = useState([]);
  const [targets, setTargets] = useState([]);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    const shuffledShapes = shuffleArray(SHAPES_CONFIG);
    setShapes(shuffledShapes.map((shape) => ({ ...shape, matched: false })));
    setTargets(shuffleArray(SHAPES_CONFIG));
    setCompleted(false);
  };

  const playShapeSound = (type) => {
    const soundFile = SHAPE_SOUNDS[type];
    if (!soundFile) return;
    const audio = new Audio(soundFile);
    audio.volume = 0.8;
    audio.play().catch(err => console.log("Audio play error:", err));
  };

  const checkMatch = (id, targetType) => {
    const shape = shapes.find((s) => s.id === id);
    if (!shape || shape.matched) return;

    if (shape.type === targetType) {
      const updated = shapes.map((s) =>
        s.id === id ? { ...s, matched: true } : s
      );
      setShapes(updated);
      playShapeSound(shape.type);

      if (updated.every((s) => s.matched)) {
        setTimeout(() => setCompleted(true), 1000);
      }
    }
  };

  return (
    <div className="w-full h-screen bg-[#F0FBFF] flex items-center justify-center p-4">
      <div className="w-full max-w-6xl h-full max-h-[900px] bg-white rounded-[3rem] shadow-2xl flex flex-col items-center overflow-hidden relative border-[12px] border-blue-50">
        
        {/* Header */}
        <div className="mt-8 text-center">
          <h1 className="text-5xl font-black text-[#FF4757] flex items-center gap-3 justify-center">
            <Sparkles className="text-yellow-400 animate-pulse" size={40} />
            Shape Talker L3
            <Sparkles className="text-yellow-400 animate-pulse" size={40} />
          </h1>
          <p className="text-blue-600 font-black text-xl mt-2 uppercase tracking-widest">
            Match to reveal the names!
          </p>
        </div>

        {/* Game Area */}
        <div className="flex flex-col flex-1 w-full px-10 my-8 overflow-y-auto custom-scrollbar">
          
          {/* Top Section - Draggable Shapes */}
          <div className="flex flex-wrap justify-center items-center gap-6 p-6 bg-blue-50/50 rounded-3xl border-4 border-dashed border-blue-100 min-h-[150px]">
            {shapes.map((shape) => (
              <div key={shape.id} className="relative">
                {!shape.matched ? (
                  <div
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData("shapeId", shape.id)}
                    className="flex items-center justify-center cursor-grab shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 bg-white p-1 rounded-xl"
                    style={{
                      ...getDimensions(shape.type),
                      backgroundColor: shape.color,
                      borderRadius: getBorderRadius(shape.type),
                      clipPath: getClipPath(shape.type),
                    }}
                  >
                    <shape.icon size={45} color="white" strokeWidth={3} className="animate-pulse" />
                  </div>
                ) : (
                  <div style={getDimensions(shape.type)} className="opacity-0" />
                )}
              </div>
            ))}
          </div>

          {/* Bottom Section - Targets */}
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-12 mt-12 pb-8">
            {targets.map((config) => {
              const matchedShape = shapes.find((s) => s.type === config.type && s.matched);

              return (
                <div key={config.id} className="flex flex-col items-center gap-3">
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      const id = Number(e.dataTransfer.getData("shapeId"));
                      checkMatch(id, config.type);
                    }}
                    className="flex items-center justify-center transition-all duration-500 shadow-sm"
                    style={{
                      ...getTargetDimensions(config.type),
                      borderRadius: getBorderRadius(config.type),
                      clipPath: getClipPath(config.type),
                      backgroundColor: matchedShape ? config.color : "transparent",
                      border: matchedShape ? "none" : "4px dashed #CBD5E0",
                    }}
                  >
                    <config.icon
                      size={55}
                      color={matchedShape ? "white" : "#CBD5E0"}
                      className={matchedShape ? "animate-bounce" : ""}
                    />
                  </div>

                  {/* REVEAL NAME HERE */}
                  <div className="min-h-[35px] flex items-center justify-center">
                    {matchedShape ? (
                      <div className="text-2xl font-black text-indigo-600 animate-revealName">
                        {config.label}
                      </div>
                    ) : (
                      <div className="w-16 h-2 bg-gray-100 rounded-full opacity-20" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Completion Overlay */}
        {completed && (
          <div className="absolute inset-0 flex items-center justify-center bg-indigo-600/90 z-50 animate-fadeIn">
            <div className="bg-white p-12 rounded-[3rem] text-center shadow-2xl animate-bounce">
              <h2 className="text-7xl font-black text-[#FF4757] mb-4 flex items-center justify-center gap-4">
                VICTORY!
                <Sparkles className="text-yellow-400 animate-ping" size={60}/>
              </h2>
              <p className="text-2xl font-bold text-gray-600 mb-10">You've mastered the advanced shapes!</p>
              <button
                onClick={initGame}
                className="px-12 py-5 bg-yellow-400 text-white font-black rounded-2xl text-2xl hover:bg-yellow-500 shadow-[0_8px_0_#d97706] active:translate-y-2 transition-all flex items-center gap-3 mx-auto"
              >
                <RefreshCcw size={30} className="animate-spin-slow" />
                Play Again
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes revealName {
          0% { opacity: 0; transform: translateY(-10px) scale(0.8); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
        .animate-revealName { animation: revealName 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-spin-slow { animation: spin 3s linear infinite; }
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 20px; }
      `}</style>
    </div>
  );
};

export default L3Shape;