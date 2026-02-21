import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, RefreshCcw, Diamond, Heart, Hexagon, Circle, Pentagon, Square } from "lucide-react";

import { shapeSounds } from "../../assets/Shape_sound/shapeSounds"; // adjust path if needed

const SHAPE_SOUNDS = {
  diamond: shapeSounds.diamond,
  heart: shapeSounds.heart,
  hexagon: shapeSounds.hexagon,      // fixed typo (was hexagaon)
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
  const [targets, setTargets] = useState([]);    // ← was missing
  const [completed, setCompleted] = useState(false);

  const navigate = useNavigate();

  // Initialize game
  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    const shuffledShapes = shuffleArray(SHAPES_CONFIG);
    setShapes(shuffledShapes.map((shape) => ({ ...shape, matched: false })));
    setTargets(shuffleArray(SHAPES_CONFIG)); // targets = shuffled config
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

      // Check win condition
      if (updated.every((s) => s.matched)) {
        setTimeout(() => {
          setCompleted(true);
        }, 600);
      }
    }
  };

  return (
    <div className="w-full h-screen bg-[#F0FBFF] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl h-full max-h-[800px] bg-white rounded-3xl shadow-2xl flex flex-col items-center overflow-hidden relative">
        {/* Header */}
        <div className="mt-8 text-center">
          <h1 className="text-4xl font-black text-[#FF4757] flex items-center gap-3 justify-center animate-bounce">
            <Sparkles className="text-yellow-400 animate-spin" />
            Shape Talker
            <Sparkles className="text-yellow-400 animate-spin" />
          </h1>
          <p className="text-blue-600 font-bold mt-2">Drag the shapes to match!</p>
        </div>

        {/* Game area */}
        <div className="flex flex-1 w-full px-10 mt-10 gap-10">
          {/* LEFT - Draggable shapes */}
          <div className="w-1/2 flex flex-wrap justify-center items-center gap-8 border-r-4 border-blue-200">
            {shapes.map(
              (shape) =>
                !shape.matched && (
                  <div
                    key={shape.id}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData("shapeId", shape.id)}
                    className="flex items-center justify-center cursor-grab shadow-lg hover:scale-110 transition-transform duration-300"
                    style={{
                      ...getDimensions(shape.type),
                      backgroundColor: shape.color,
                      borderRadius: getBorderRadius(shape.type),
                      clipPath: getClipPath(shape.type),
                    }}
                  >
                    <shape.icon size={45} color="white" strokeWidth={3} className="animate-pulse" />
                  </div>
                )
            )}
          </div>

          {/* RIGHT - Drop targets */}
          <div className="w-1/2 flex flex-wrap justify-center items-center gap-10">
            {targets.map((config) => {
              const isMatched = shapes.find((s) => s.type === config.type)?.matched;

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
                    ...getTargetDimensions(config.type),
                    borderRadius: getBorderRadius(config.type),
                    clipPath: getClipPath(config.type),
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

        {/* Completion overlay */}
        {completed && (
          <div className="absolute inset-0 flex items-center justify-center bg-blue-500/90 z-50 animate-fadeIn">
            <div className="bg-white p-12 rounded-3xl text-center shadow-2xl animate-bounce">
              <h2 className="text-6xl font-black text-[#FF4757] mb-8 flex items-center justify-center gap-3">
                AWESOME!
                <Sparkles className="text-yellow-400 animate-ping" />
              </h2>
              <div className="flex justify-center gap-6">
                <button
                  onClick={initGame}
                  className="px-10 py-4 bg-yellow-400 font-bold rounded-2xl text-xl hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <RefreshCcw className="animate-spin" />
                  Play Again
                </button>
                <button
                  onClick={goToNextLevel}
                  className="px-10 py-4 bg-green-400 font-bold rounded-2xl text-xl hover:scale-105 transition-transform"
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
      `}</style>
    </div>
  );
};

export default L2Shape;