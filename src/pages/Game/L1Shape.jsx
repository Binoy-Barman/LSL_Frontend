import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCcw, Star, Circle, Square, Triangle, Trophy, ChevronRight } from 'lucide-react';

// Import your shape sounds
import { shapeSounds } from "../../assets/Shape_sound/shapeSounds";

// 🔊 Sound Configuration (Fixed typos and added missing shapes if needed)
const SHAPE_SOUNDS = {
  circle: shapeSounds.circle || shapeSounds.oval,     // fallback if you have oval instead
  square: shapeSounds.square || shapeSounds.rectangle,
  triangle: shapeSounds.triangle,
  star: shapeSounds.star,
  // Add more if you expand SHAPES_CONFIG later
};

const SHAPES_CONFIG = [
  { 
    id: 'circle', 
    color: '#FF4757', 
    icon: Circle, 
    label: "Circle", 
    bg: 'bg-red-50', 
    border: 'border-red-200' 
  },
  { 
    id: 'square', 
    color: '#1E90FF', 
    icon: Square, 
    label: "Square", 
    bg: 'bg-blue-50', 
    border: 'border-blue-200' 
  },
  { 
    id: 'triangle', 
    color: '#2ED573', 
    icon: Triangle, 
    label: "Triangle", 
    bg: 'bg-green-50', 
    border: 'border-green-200' 
  },
  { 
    id: 'star', 
    color: '#FFA502', 
    icon: Star, 
    label: "Star", 
    bg: 'bg-yellow-50', 
    border: 'border-yellow-200' 
  },
];

const L1Shape = () => {
  const [shapes, setShapes] = useState([]);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const constraintsRef = useRef(null);
  const audioRef = useRef(new Audio());

  // Play sound function
  const playShapeSound = (shapeId) => {
    const soundSrc = SHAPE_SOUNDS[shapeId];
    if (soundSrc) {
      try {
        audioRef.current.src = soundSrc;
        audioRef.current.volume = 0.7; // Nice balanced volume
        audioRef.current.play().catch(err => {
          console.warn("Audio play failed:", err);
        });
      } catch (error) {
        console.warn("Sound playback error:", error);
      }
    }
  };

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    const shuffled = [...SHAPES_CONFIG].sort(() => Math.random() - 0.5);
    setShapes(shuffled.map(s => ({ 
      ...s, 
      matched: false, 
      key: Math.random() 
    })));
    setCompleted(false);
    setScore(0);
  };

  const handleDragEnd = (event, info, shapeId) => {
    const isOverTargetArea = info.point.x > window.innerWidth / 2;
    
    if (isOverTargetArea) {
      // Play sound when shape is correctly placed
      playShapeSound(shapeId);

      setShapes(prev => {
        const newState = prev.map(s => 
          s.id === shapeId ? { ...s, matched: true } : s
        );

        const allMatched = newState.every(s => s.matched);
        
        if (allMatched) {
          setScore(prevScore => prevScore + 500);
          setCompleted(true);
        }
        
        return newState;
      });

      setScore(prev => prev + 50);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-50" />
      </div>

      <motion.div 
        ref={constraintsRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-6xl h-[85vh] bg-white rounded-[40px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] border-8 border-white flex flex-col overflow-hidden"
      >
        {/* Header Bar */}
        <div className="px-10 py-6 flex justify-between items-center bg-white/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-400 rounded-2xl shadow-lg rotate-3">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-800 tracking-tight">Shape Talker</h1>
              <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Level 01 • Discovery</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="bg-slate-100 px-6 py-3 rounded-2xl flex items-center gap-3">
              <Trophy className="text-yellow-500 w-5 h-5" />
              <span className="font-black text-slate-700 text-xl">{score}</span>
            </div>
            <button 
              onClick={initGame}
              className="p-3 hover:bg-slate-100 rounded-2xl transition-colors text-slate-400 hover:text-slate-600"
            >
              <RefreshCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Game Canvas */}
        <div className="flex-1 flex w-full relative">
          
          {/* LEFT: SOURCE PANTRY (Draggable Shapes) */}
          <div className="w-1/2 p-12 flex flex-wrap content-center justify-center gap-12">
            <AnimatePresence>
              {shapes.map((shape) => !shape.matched && (
                <motion.div
                  key={shape.key}
                  drag
                  dragConstraints={constraintsRef}
                  dragElastic={0.15}
                  whileDrag={{ scale: 1.25, rotate: 8, zIndex: 50 }}
                  onDragEnd={(e, info) => handleDragEnd(e, info, shape.id)}
                  className="cursor-grab active:cursor-grabbing relative group"
                >
                  {/* Drop Shadow Reflection */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-14 h-3 bg-slate-300 rounded-full blur-md opacity-0 group-hover:opacity-80 transition-opacity" />
                  
                  <div 
                    className="w-28 h-28 flex items-center justify-center shadow-2xl relative transition-transform"
                    style={{
                      backgroundColor: shape.color,
                      borderRadius: shape.id === 'circle' ? '999px' : shape.id === 'square' ? '24px' : '0',
                      clipPath: shape.id === 'triangle' 
                        ? 'polygon(50% 0%, 0% 100%, 100% 100%)' 
                        : shape.id === 'star' 
                        ? 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' 
                        : 'none'
                    }}
                  >
                    <shape.icon size={48} color="white" strokeWidth={3} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* DIVIDER */}
          <div className="w-1 bg-slate-50 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md border border-slate-100 text-slate-300">
              <ChevronRight size={20} />
            </div>
          </div>

          {/* RIGHT: TARGET AREAS */}
          <div className="w-1/2 p-12 grid grid-cols-2 gap-8 content-center">
            {SHAPES_CONFIG.map((config) => {
              const isMatched = shapes.find(s => s.id === config.id)?.matched || false;
              
              return (
                <div key={config.id} className="flex flex-col items-center gap-4">
                  <div 
                    className={`w-32 h-32 flex items-center justify-center transition-all duration-700 relative
                      ${isMatched ? 'scale-110 shadow-2xl' : 'border-4 border-dashed border-slate-200 bg-slate-50/70'}
                    `}
                    style={{
                      backgroundColor: isMatched ? config.color : 'transparent',
                      borderRadius: config.id === 'circle' ? '999px' : config.id === 'square' ? '28px' : '0',
                      clipPath: config.id === 'triangle' 
                        ? 'polygon(50% 0%, 0% 100%, 100% 100%)' 
                        : config.id === 'star' 
                        ? 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' 
                        : 'none'
                    }}
                  >
                    <config.icon 
                      size={54} 
                      color={isMatched ? 'white' : '#CBD5E1'} 
                      strokeWidth={isMatched ? 3 : 2}
                      className={isMatched ? 'animate-[bounce_0.8s_ease-in-out_infinite]' : ''}
                    />
                  </div>
                  
                  <AnimatePresence>
                    {isMatched && (
                      <motion.span 
                        initial={{ opacity: 0, y: 12, scale: 0.6 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="text-xl font-black text-slate-700 bg-white px-5 py-1.5 rounded-full shadow-sm border border-slate-100"
                      >
                        {config.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* WIN OVERLAY */}
        <AnimatePresence>
          {completed && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-indigo-600/95 z-50 flex items-center justify-center p-6"
            >
              <motion.div 
                initial={{ scale: 0.8, y: 60 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: "spring", bounce: 0.4 }}
                className="bg-white rounded-[40px] p-12 text-center max-w-md shadow-2xl"
              >
                <div className="w-24 h-24 bg-yellow-400 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-xl rotate-6">
                  <Trophy size={48} color="white" />
                </div>
                <h2 className="text-5xl font-black text-slate-800 mb-2">Awesome!</h2>
                <p className="text-slate-500 font-bold mb-8 text-lg">
                  You matched all the shapes!<br />
                  Final Score: <span className="text-indigo-600">{score}</span> points
                </p>
                
                <div className="flex flex-col gap-3">
                  <button
                    onClick={initGame}
                    className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl text-xl shadow-xl hover:bg-indigo-700 active:scale-95 transition-all"
                  >
                    PLAY AGAIN
                  </button>
                  <button className="w-full py-4 text-slate-400 font-bold text-lg hover:text-slate-600 transition-colors">
                    Back to Menu
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default L1Shape;