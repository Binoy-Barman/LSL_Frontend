import React, { useState, useEffect } from "react";
import { Sparkles, RefreshCcw, Star, Circle, Square, Triangle } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Note: Ensure your asset pathing is correct for your local environment
import { shapeSounds } from "../../assets/Shape_sound/shapeSounds";

const SHAPE_SOUNDS = {
  circle: shapeSounds?.circle,
  square: shapeSounds?.square,
  triangle: shapeSounds?.triangle,
  star: shapeSounds?.star,
};

const SHAPES_CONFIG = [
  { id: 1, type: "circle", color: "#FF4757", icon: Circle, label: "Circle" },
  { id: 2, type: "square", color: "#1E90FF", icon: Square, label: "Square" },
  { id: 3, type: "triangle", color: "#2ED573", icon: Triangle, label: "Triangle" },
  { id: 4, type: "star", color: "#FFA502", icon: Star, label: "Star" },
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const L1Shape = () => {
  const [shapes, setShapes] = useState([]);
  const [completed, setCompleted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    const shuffledConfig = shuffleArray(SHAPES_CONFIG);
    const newShapes = shuffledConfig.map((shape) => ({
      ...shape,
      matched: false,
    }));
    setShapes(newShapes);
    setCompleted(false);
  };

  const goToNextLevel = () => {
    navigate('/l2shape');
  };

  const playShapeSound = (type) => {
    const soundFile = SHAPE_SOUNDS[type];
    if (!soundFile) return;

    const audio = new Audio(soundFile);
    audio.volume = 0.8;
    audio.play().catch(err => console.log("Audio play blocked until user interaction."));
  };

  const checkMatch = (id, targetType) => {
    const shape = shapes.find((s) => s.id === id);
    if (!shape || shape.matched) return;

    // Check if the dragged shape's type matches the target's type
    if (shape.type === targetType) {
      const updated = shapes.map((s) =>
        s.id === id ? { ...s, matched: true } : s
      );

      setShapes(updated);
      playShapeSound(shape.type);

      if (updated.every((s) => s.matched)) {
        setTimeout(() => {
          setCompleted(true);
        }, 800);
      }
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#F0FBFF] flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-5xl h-[85vh] bg-white rounded-3xl shadow-2xl flex flex-col items-center overflow-hidden relative">
        
        {/* Header */}
        <div className="mt-6 text-center">
          <h1 className="text-5xl font-black text-[#FF4757] flex items-center gap-3 justify-center animate-bounce">
            <Sparkles className="text-yellow-400 animate-spin" />
            Shape Talker
            <Sparkles className="text-yellow-400 animate-spin" />
          </h1>
          <p className="text-blue-600 text-xl font-bold mt-2">
            Drag the colorful shapes to their targets!
          </p>
        </div>

        {/* Game Area */}
        <div className="flex flex-1 w-full px-6 mb-8 gap-4 items-stretch">
          
          {/* LEFT - SOURCE SHAPES (Draggable) */}
          <div className="w-1/2 flex flex-wrap justify-center items-center gap-6 border-r-4 border-dashed border-blue-100 p-4">
            {shapes.map((shape) => (
              <div key={shape.id} className="w-[120px] h-[120px] flex items-center justify-center">
                {!shape.matched && (
                  <div
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData("shapeId", shape.id)}
                    className="flex items-center justify-center cursor-grab active:cursor-grabbing shadow-xl hover:scale-110 transition-transform duration-300"
                    style={{
                      width: "100px",
                      height: "100px",
                      backgroundColor: shape.color,
                      borderRadius: shape.type === "circle" ? "50%" : shape.type === "square" ? "16px" : "0",
                      clipPath:
                        shape.type === "triangle"
                          ? "polygon(50% 0%, 0% 100%, 100% 100%)"
                          : shape.type === "star"
                          ? "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                          : undefined,
                    }}
                  >
                    <shape.icon size={45} color="white" strokeWidth={3} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* RIGHT - TARGETS (Drop Zones) */}
          <div className="w-1/2 grid grid-cols-2 gap-4 content-center p-4">
            {SHAPES_CONFIG.map((config) => {
              const matchedShape = shapes.find((s) => s.type === config.type && s.matched);
              const isMatched = !!matchedShape;

              return (
                <div key={config.id} className="flex flex-col items-center gap-3">
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const id = Number(e.dataTransfer.getData("shapeId"));
                      checkMatch(id, config.type);
                    }}
                    className={`flex items-center justify-center transition-all duration-500 ${isMatched ? "scale-105 shadow-lg" : "hover:bg-blue-50"}`}
                    style={{
                      width: "110px",
                      height: "110px",
                      borderRadius: config.type === "circle" ? "50%" : config.type === "square" ? "16px" : "0",
                      clipPath:
                        config.type === "triangle"
                          ? "polygon(50% 0%, 0% 100%, 100% 100%)"
                          : config.type === "star"
                          ? "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                          : undefined,
                      backgroundColor: isMatched ? config.color : "white",
                      border: isMatched ? "none" : "4px dashed #CBD5E0",
                    }}
                  >
                    <config.icon
                      size={50}
                      color={isMatched ? "white" : "#E2E8F0"}
                      className={isMatched ? "animate-pulse" : ""}
                    />
                  </div>
                  
                  {/* LABEL - ONLY SHOWS AFTER MATCH */}
                  <div className="h-8"> {/* Fixed height prevents layout jump */}
                    {isMatched && (
                      <span className="text-2xl font-black tracking-wide text-gray-700 animate-bounce block">
                        {config.label}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Completion Screen Overlay */}
        {completed && (
          <div className="absolute inset-0 flex items-center justify-center bg-blue-500/90 z-50 animate-fadeIn">
            <div className="bg-white p-12 rounded-3xl text-center shadow-[0_0_50px_rgba(0,0,0,0.3)] scale-up">
              <h2 className="text-6xl font-black text-[#FF4757] mb-6 flex items-center justify-center gap-4">
                WOW!
                <Sparkles className="text-yellow-400 w-16 h-16" />
              </h2>
              <p className="text-2xl font-bold text-gray-600 mb-8">You matched all the shapes!</p>
              <div className="flex justify-center gap-6">
                <button
                  onClick={initGame}
                  className="px-8 py-4 bg-yellow-400 text-white font-black rounded-2xl text-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-lg"
                >
                  <RefreshCcw size={28} />
                  TRY AGAIN
                </button>
                <button
                  onClick={goToNextLevel}
                  className="px-8 py-4 bg-green-500 text-white font-black rounded-2xl text-xl hover:scale-105 active:scale-95 transition-all shadow-lg"
                >
                  NEXT LEVEL ➔
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .scale-up {
          animation: scaleUp 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes scaleUp {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}} />
    </div>
  );
};

export default L1Shape;