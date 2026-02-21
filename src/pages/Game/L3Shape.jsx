import React, { useState, useEffect } from "react";
import { Sparkles, RefreshCcw, Diamond, Heart, Hexagon, Circle, Pentagon, Square, Star, Triangle } from "lucide-react";
import { shapeSounds } from "../../assets/Shape_sound/shapeSounds";

// 🔊 Add new sounds for L3
const SHAPE_SOUNDS = {
  diamond: shapeSounds.diamond,
  heart: shapeSounds.heart,
  hexagon: shapeSounds.hexagaon,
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

// 🎲 Shuffle utility
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// ⬜ Shape dimensions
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

// 🔷 Custom clipPaths for shapes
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
    case "triangle":
      return "polygon(50% 0%, 100% 100%, 0% 100%)";
    case "star":
      return "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
    default:
      return undefined;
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
    audio.play();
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
        setTimeout(() => setCompleted(true), 500);
      }
    }
  };

  return (
    <div className="w-full h-screen bg-[#F0FBFF] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl h-full max-h-[900px] bg-white rounded-3xl shadow-2xl flex flex-col items-center overflow-hidden">
        {/* Header */}
        <div className="mt-8 text-center">
          <h1 className="text-4xl font-black text-[#FF4757] flex items-center gap-3 justify-center animate-bounce">
            <Sparkles className="text-yellow-400 animate-spin" />
            Shape Talker L3
            <Sparkles className="text-yellow-400 animate-spin" />
          </h1>
          <p className="text-blue-600 font-bold mt-2">
            Drag the shapes to match!
          </p>
        </div>

        {/* Layout */}
        <div className="flex flex-1 w-full px-10 mt-10 gap-8 flex-wrap justify-center">
          {/* Shapes */}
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

          {/* Targets */}
          {targets.map((config) => {
            const isMatched = shapes.find((s) => s.type === config.type)?.matched;
            return (
              <div
                key={config.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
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
                  margin: "8px",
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

        {/* Completion */}
        {completed && (
          <div className="absolute inset-0 flex items-center justify-center bg-blue-500/90 animate-fadeIn">
            <div className="bg-white p-12 rounded-3xl text-center shadow-2xl animate-bounce">
              <h2 className="text-6xl font-black text-[#FF4757] mb-6 flex items-center justify-center gap-2">
                AWESOME!
                <Sparkles className="text-yellow-400 animate-ping" />
              </h2>
              <button
                onClick={initGame}
                className="px-10 py-4 bg-yellow-400 font-bold rounded-2xl text-xl hover:scale-105 transition-transform"
              >
                <RefreshCcw className="inline mr-2 animate-spin" />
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
      `}</style>
    </div>
  );
};

export default L3Shape;