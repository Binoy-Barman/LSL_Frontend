import React, { useState, useEffect } from "react";
import { Sparkles, RefreshCcw, Star, Circle, Square, Triangle } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { shapeSounds } from "../../assets/Shape_sound/shapeSounds";

const SHAPE_SOUNDS = {
  circle: shapeSounds.circle,
  square: shapeSounds.square,
  triangle: shapeSounds.triangle,
  star: shapeSounds.star,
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

  // 🔥 Initialize Game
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

  // 🔊 Play Shape Sound
  const playShapeSound = (type) => {
    const soundFile = SHAPE_SOUNDS[type];
    if (!soundFile) return;

    const audio = new Audio(soundFile);
    audio.volume = 0.8;
    audio.play();
  };

  // 🎯 Check Match
  const checkMatch = (id, targetType) => {
    const shape = shapes.find((s) => s.id === id);
    if (!shape || shape.matched) return;

    if (shape.type === targetType) {
      const updated = shapes.map((s) =>
        s.id === id ? { ...s, matched: true } : s
      );

      setShapes(updated);

      playShapeSound(shape.type);

      // ✅ Check if all matched
      if (updated.every((s) => s.matched)) {
        setTimeout(() => {
          setCompleted(true);
        }, 500);
      }
    }
  };

  return (
    <div className="w-full h-screen bg-[#F0FBFF] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl h-full max-h-[800px] bg-white rounded-3xl shadow-2xl flex flex-col items-center overflow-hidden">
        {/* Header */}
        <div className="mt-8 text-center">
          <h1 className="text-4xl font-black text-[#FF4757] flex items-center gap-3 justify-center animate-bounce">
            <Sparkles className="text-yellow-400 animate-spin" />
            Shape Talker
            <Sparkles className="text-yellow-400 animate-spin" />
          </h1>
          <p className="text-blue-600 font-bold mt-2">
            Drag the shapes to match!
          </p>
        </div>

        {/* Layout */}
        <div className="flex flex-1 w-full px-10 mt-10 gap-10">
          {/* LEFT - SHAPES */}
          <div className="w-1/2 flex flex-wrap justify-center items-center gap-8 border-r-4 border-blue-200">
            {shapes.map(
              (shape) =>
                !shape.matched && (
                  <div
                    key={shape.id}
                    draggable
                    onDragStart={(e) =>
                      e.dataTransfer.setData("shapeId", shape.id)
                    }
                    className="flex items-center justify-center cursor-grab shadow-lg hover:scale-110 transition-transform duration-300"
                    style={{
                      width: "100px",
                      height: "100px",
                      backgroundColor: shape.color,
                      borderRadius:
                        shape.type === "circle"
                          ? "50%"
                          : shape.type === "square"
                          ? "16px"
                          : "0",
                      clipPath:
                        shape.type === "triangle"
                          ? "polygon(50% 0%, 0% 100%, 100% 100%)"
                          : shape.type === "star"
                          ? "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                          : undefined,
                    }}
                  >
                    <shape.icon size={45} color="white" strokeWidth={3} className="animate-pulse" />
                  </div>
                )
            )}
          </div>

          {/* RIGHT - TARGETS */}
          <div className="w-1/2 flex flex-col justify-center items-center gap-10">
            {SHAPES_CONFIG.map((config) => {
              const isMatched = shapes.find(
                (s) => s.type === config.type
              )?.matched;

              return (
                <div
                  key={config.id}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const id = Number(e.dataTransfer.getData("shapeId"));
                    checkMatch(id, config.type);
                  }}
                  className="flex items-center justify-center transition-all duration-300 hover:rotate-6"
                  style={{
                    width: "110px",
                    height: "110px",
                    borderRadius:
                      config.type === "circle"
                        ? "50%"
                        : config.type === "square"
                        ? "16px"
                        : "0",
                    clipPath:
                      config.type === "triangle"
                        ? "polygon(50% 0%, 0% 100%, 100% 100%)"
                        : config.type === "star"
                        ? "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                        : undefined,
                    backgroundColor: isMatched ? config.color : "white",
                    border: isMatched ? "none" : "3px dashed #A5B1C2",
                  }}
                >
                  <config.icon
                    size={55}
                    color={isMatched ? "white" : "#ccc"}
                    className={isMatched ? "animate-spin" : ""}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Completion Screen */}
        {completed && (
          <div className="absolute inset-0 flex items-center justify-center bg-blue-500/90 animate-fadeIn">
            <div className="bg-white p-12 rounded-3xl text-center shadow-2xl animate-bounce">
              <h2 className="text-6xl font-black text-[#FF4757] mb-6 flex items-center justify-center gap-2">
                AWESOME!
                <Sparkles className="text-yellow-400 animate-ping" />
              </h2>
              <div className="flex justify-center gap-4">
                <button
                  onClick={initGame}
                  className="px-10 py-4 bg-yellow-400 font-bold rounded-2xl text-xl hover:scale-105 transition-transform"
                >
                  <RefreshCcw className="inline mr-2 animate-spin" />
                  Play Again
                </button>
                <button
                  onClick={goToNextLevel}
                  className="px-10 py-4 bg-green-400 font-bold rounded-2xl text-xl hover:scale-105 transition-transform"
                >
                  Go to Next Level
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default L1Shape;