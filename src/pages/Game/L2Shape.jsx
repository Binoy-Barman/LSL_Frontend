import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, RefreshCcw, Diamond, Heart, Hexagon, Circle, Pentagon, Square } from "lucide-react";

import { shapeSounds } from "../../assets/Shape_sound/shapeSounds"; 

const SHAPE_SOUNDS = {
  diamond: shapeSounds.diamond,
  heart: shapeSounds.heart,
  hexagon: shapeSounds.hexagon,
  oval: shapeSounds.oval,
  pentagon: shapeSounds.pentagon,
  rectangle: shapeSounds.rectangle,
};

const SHAPES_CONFIG = [
  { id: 1, type: "diamond",   color: "#FF4757", icon: Diamond,   label: "Diamond" },
  { id: 2, type: "heart",     color: "#1E90FF", icon: Heart,     label: "Heart" },
  { id: 3, type: "hexagon",   color: "#2ED573", icon: Hexagon,   label: "Hexagon" },
  { id: 4, type: "oval",      color: "#FFA502", icon: Circle,    label: "Oval" },
  { id: 5, type: "pentagon",  color: "#BE2EDD", icon: Pentagon,  label: "Pentagon" },
  { id: 6, type: "rectangle", color: "#00CEC9", icon: Square,    label: "Rectangle" },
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
  if (["oval", "rectangle"].includes(type)) {
    return { width: "130px", height: "90px" };
  }
  return { width: "100px", height: "100px" };
};

const getTargetDimensions = (type) => {
  if (["oval", "rectangle"].includes(type)) {
    return { width: "140px", height: "100px" };
  }
  return { width: "110px", height: "110px" };
};

const getBorderRadius = (type) => {
  if (type === "oval") return "50%";
  if (type === "rectangle") return "16px";
  return "0";
};

const getClipPath = (type) => {
  switch (type) {
    case "diamond":
      return "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)";
    case "heart":
      return "polygon(50% 5%, 80% 0%, 100% 20%, 100% 45%, 92% 60%, 50% 95%, 8% 60%, 0% 45%, 0% 20%, 20% 0%)";
    case "hexagon":
      return "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";
    case "pentagon":
      return "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)";
    default:
      return undefined;
  }
};

const L2Shape = () => {
  const [shapes, setShapes] = useState([]);
  const [targets, setTargets] = useState([]);
  const [completed, setCompleted] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    const shuffledShapes = shuffleArray(SHAPES_CONFIG);
    setShapes(shuffledShapes.map((shape) => ({ ...shape, matched: false })));
    setTargets(shuffleArray(SHAPES_CONFIG)); 
    setCompleted(false);
  };

  const goToNextLevel = () => {
    navigate("/l3shape");
  };

  const playShapeSound = (type) => {
    const soundFile = SHAPE_SOUNDS[type];
    if (!soundFile) return;
    try {
      const audio = new Audio(soundFile);
      audio.volume = 0.8;
      audio.play().catch((e) => console.log("Audio play failed:", e));
    } catch (err) {
      console.log("Audio error:", err);
    }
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
        setTimeout(() => {
          setCompleted(true);
        }, 1000);
      }
    }
  };

  return (
    <div className="w-full h-screen bg-[#F0FBFF] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl h-full max-h-[850px] bg-white rounded-[3rem] shadow-2xl flex flex-col items-center overflow-hidden relative border-[12px] border-blue-50">
        
        {/* Header */}
        <div className="mt-8 text-center">
          <h1 className="text-5xl font-black text-[#FF4757] flex items-center gap-3 justify-center">
            <Sparkles className="text-yellow-400 animate-pulse" size={40} />
            Shape Talker
            <Sparkles className="text-yellow-400 animate-pulse" size={40} />
          </h1>
          <p className="text-blue-600 font-black text-xl mt-2 uppercase tracking-widest">Match to reveal the name!</p>
        </div>

        {/* Game area */}
        <div className="flex flex-1 w-full px-10 my-8 gap-8">
          
          {/* LEFT - Draggable shapes */}
          <div className="w-1/2 flex flex-wrap justify-center items-center gap-6 border-r-8 border-dashed border-blue-100 p-4 bg-blue-50/30 rounded-3xl">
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
                    <shape.icon size={45} color="white" strokeWidth={3} />
                  </div>
                ) : (
                  // Empty space where shape used to be
                  <div style={getDimensions(shape.type)} className="opacity-0" />
                )}
              </div>
            ))}
          </div>

          {/* RIGHT - Drop targets */}
          <div className="w-1/2 flex flex-wrap justify-center items-center gap-x-12 gap-y-16 p-4">
            {targets.map((config) => {
              const matchedShape = shapes.find((s) => s.type === config.type && s.matched);

              return (
                <div key={config.id} className="flex flex-col items-center gap-4">
                  {/* The Drop Target Area */}
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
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

                  {/* NAME - ONLY SHOWS AFTER MATCHING */}
                  <div className="min-h-[40px] flex items-center justify-center">
                    {matchedShape ? (
                      <div className="text-3xl font-black text-indigo-600 animate-in zoom-in slide-in-from-top-2 duration-300">
                        {config.label}
                      </div>
                    ) : (
                      <div className="text-3xl font-black text-transparent opacity-0">
                        HIDDEN
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Completion overlay */}
        {completed && (
          <div className="absolute inset-0 flex items-center justify-center bg-indigo-600/90 z-50 animate-fadeIn">
            <div className="bg-white p-12 rounded-[3rem] text-center shadow-2xl animate-bounce">
              <h2 className="text-7xl font-black text-[#FF4757] mb-4 flex items-center justify-center gap-4">
                GREAT JOB! 
                <Sparkles className="text-yellow-400 animate-ping" size={60}/>
              </h2>
              <p className="text-2xl font-bold text-gray-600 mb-10">You learned all the shapes!</p>
              <div className="flex justify-center gap-6">
                <button
                  onClick={initGame}
                  className="px-10 py-5 bg-yellow-400 text-white font-black rounded-2xl text-2xl hover:bg-yellow-500 shadow-[0_8px_0_#d97706] active:translate-y-2 transition-all flex items-center gap-3"
                >
                  <RefreshCcw size={30} />
                  Play Again
                </button>
                <button
                  onClick={goToNextLevel}
                  className="px-10 py-5 bg-green-500 text-white font-black rounded-2xl text-2xl hover:bg-green-600 shadow-[0_8px_0_#15803d] active:translate-y-2 transition-all"
                >
                  Next Level →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-in {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default L2Shape;