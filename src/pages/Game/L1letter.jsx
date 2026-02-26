import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Game Data ---
const WORDS = [
  { word: 'FISH', icon: '🐠', color: 'bg-orange-400' },
  { word: 'BOAT', icon: '🚢', color: 'bg-blue-400' },
  { word: 'STAR', icon: '⭐', color: 'bg-yellow-400' },
  { word: 'CRAB', icon: '🦀', color: 'bg-red-400' },
  { word: 'WHALE', icon: '🐋', color: 'bg-indigo-400' },
  { word: 'SHARK', icon: '🦈', color: 'bg-slate-400' },
  { word: 'SHELL', icon: '🐚', color: 'bg-pink-300' },
  { word: 'SQUID', icon: '🦑', color: 'bg-purple-400' },
  { word: 'TURTLE', icon: '🐢', color: 'bg-green-500' },
  { word: 'CORAL', icon: '🪸', color: 'bg-rose-400' },
  { word: 'OCTO', icon: '🐙', color: 'bg-purple-500' },
  { word: 'SUN', icon: '☀️', color: 'bg-yellow-500' },
  { word: 'WAVE', icon: '🌊', color: 'bg-cyan-500' },
  { word: 'SHIP', icon: '🚢', color: 'bg-zinc-500' },
  { word: 'SAND', icon: '🏖️', color: 'bg-amber-300' },
];

// --- Components ---

const Bubble = ({ letter, onCollect, style }) => (
  <motion.div
    initial={{ y: 800, opacity: 0, scale: 0.8 }}
    animate={{ y: -200, opacity: 1, scale: 1 }}
    exit={{ scale: 2.5, opacity: 0, filter: "brightness(2)" }}
    transition={{ 
      y: { duration: 15, ease: "linear" },
      opacity: { duration: 0.5 }
    }}
    className="absolute cursor-pointer p-4"
    style={style}
    onPointerDown={() => onCollect(letter)}
  >
    <motion.div 
      whileTap={{ scale: 0.8 }}
      className="w-20 h-20 bg-white/40 backdrop-blur-md border-4 border-white/60 rounded-full flex items-center justify-center text-4xl font-black text-white shadow-[0_0_20px_rgba(255,255,255,0.5)]"
    >
      {letter}
      <div className="absolute top-2 left-4 w-4 h-4 bg-white/60 rounded-full" />
    </motion.div>
  </motion.div>
);

export default function L1letter() {
  const [gameState, setGameState] = useState('HUB'); // HUB, COLLECTING, SOLVING, WIN
  const [currentWord, setCurrentWord] = useState(null);
  const [collectedLetters, setCollectedLetters] = useState([]);
  const [bubbles, setBubbles] = useState([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (gameState !== 'COLLECTING') return;

    const interval = setInterval(() => {
      const id = Math.random();
      const remaining = currentWord.word.split('').filter(l => !collectedLetters.includes(l));
      const targetLetter = remaining.length > 0 && Math.random() > 0.3 
        ? remaining[Math.floor(Math.random() * remaining.length)]
        : currentWord.word[Math.floor(Math.random() * currentWord.word.length)];

      const newBubble = {
        id,
        letter: targetLetter,
        style: { left: `${Math.random() * 70 + 15}%` }
      };
      setBubbles(prev => [...prev.slice(-8), newBubble]);
    }, 2000);

    return () => clearInterval(interval);
  }, [gameState, currentWord, collectedLetters]);

  const startQuest = (wordObj) => {
    setCurrentWord(wordObj);
    setCollectedLetters([]);
    setBubbles([]);
    setGameState('COLLECTING');
  };

  const collectLetter = (letter) => {
    if (currentWord.word.includes(letter)) {
      setCollectedLetters(prev => [...prev, letter]);
      setScore(s => s + 10);
      setBubbles(prev => prev.filter(b => b.letter !== letter || Math.random() > 0.2));
      
      const distinctCollected = new Set([...collectedLetters, letter]);
      const required = new Set(currentWord.word.split(''));
      
      if ([...required].every(l => distinctCollected.has(l))) {
        setGameState('SOLVING');
      }
    }
  };

  const checkWord = (arrangedLetters) => {
    if (arrangedLetters.join('') === currentWord.word) {
      setScore(s => s + 100);
      setGameState('WIN');
    }
  };

  // Helper to split words into two rows
  const midIndex = Math.ceil(WORDS.length / 2);
  const firstRow = WORDS.slice(0, midIndex);
  const secondRow = WORDS.slice(midIndex);

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-blue-300 via-blue-500 to-indigo-800 overflow-hidden select-none touch-none">
      
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -1000],
              x: [0, (i % 2 === 0 ? 30 : -30)]
            }}
            transition={{ duration: 15 + Math.random() * 10, repeat: Infinity, delay: i * 1.5, ease: "linear" }}
            className="absolute bottom-[-10%] w-6 h-6 bg-white/40 rounded-full"
            style={{ left: `${i * 9}%` }}
          />
        ))}
      </div>

      {/* UI Overlay */}
      <div className="absolute top-0 w-full p-4 flex justify-between items-center z-50">
        <div className="bg-yellow-400 text-yellow-900 px-6 py-2 rounded-full font-black shadow-xl border-2 border-white">
          ⭐ {score}
        </div>
        <div className="text-white text-2xl font-black drop-shadow-lg tracking-tight uppercase">
          Find the Picture Letter
        </div>
        <div className="w-20" /> {/* Spacer */}
      </div>

      {/* Game Scenes */}
      <main className="h-full w-full flex flex-col items-center relative pt-20">
        <AnimatePresence mode="wait">
          
          {gameState === 'HUB' && (
            <motion.div 
              key="hub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col justify-center items-center h-full w-full overflow-hidden"
            >
              <h2 className="text-white text-3xl font-black mb-10 drop-shadow-md">Tap a picture to start!</h2>
              
              <div className="w-full space-y-8 px-8 overflow-x-auto pb-10 scrollbar-hide">
                {/* Row 1 */}
                <div className="flex gap-6 min-w-max justify-center">
                  {firstRow.map((w) => (
                    <motion.button
                      key={w.word}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => startQuest(w)}
                      className={`${w.color} p-6 rounded-[40px] shadow-2xl border-4 border-white flex flex-col items-center min-w-[140px]`}
                    >
                      <span className="text-6xl mb-2 drop-shadow-md">{w.icon}</span>
                      <span className="text-white font-black text-lg tracking-widest uppercase">{w.word}</span>
                    </motion.button>
                  ))}
                </div>

                {/* Row 2 */}
                <div className="flex gap-6 min-w-max justify-center">
                  {secondRow.map((w) => (
                    <motion.button
                      key={w.word}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => startQuest(w)}
                      className={`${w.color} p-6 rounded-[40px] shadow-2xl border-4 border-white flex flex-col items-center min-w-[140px]`}
                    >
                      <span className="text-6xl mb-2 drop-shadow-md">{w.icon}</span>
                      <span className="text-white font-black text-lg tracking-widest uppercase">{w.word}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {gameState === 'COLLECTING' && (
            <motion.div key="collecting" className="w-full h-full relative flex flex-col items-center pt-10">
              {/* Word Display with Icon */}
              <div className="flex flex-col items-center bg-white/20 backdrop-blur-md p-10 rounded-[60px] border-4 border-white/40 shadow-2xl z-20">
                <div className="text-9xl mb-6 animate-bounce">{currentWord.icon}</div>
                <div className="flex space-x-3">
                  {currentWord.word.split('').map((l, i) => (
                    <motion.div 
                      key={i} 
                      animate={collectedLetters.includes(l) ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
                      className={`w-16 h-16 rounded-2xl border-4 flex items-center justify-center text-4xl font-black transition-all duration-500 ${
                        collectedLetters.includes(l) 
                        ? 'bg-green-400 text-white border-green-200 shadow-[0_0_15px_rgba(74,222,128,0.5)]' 
                        : 'bg-white/10 text-white/20 border-white/20'
                      }`}
                    >
                      {collectedLetters.includes(l) ? l : ''}
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <AnimatePresence>
                {bubbles.map(bubble => (
                  <Bubble 
                    key={bubble.id} 
                    letter={bubble.letter} 
                    style={bubble.style} 
                    onCollect={collectLetter} 
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {gameState === 'SOLVING' && (
            <motion.div key="solving" className="flex flex-col items-center justify-center h-full">
              <div className="text-[140px] mb-10 filter drop-shadow-2xl">{currentWord.icon}</div>
              <div className="flex flex-wrap justify-center gap-4 mb-16">
                {currentWord.word.split('').map((char, i) => (
                  <motion.div
                    key={i}
                    className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-5xl font-black text-blue-600 shadow-[0_10px_0_#bfdbfe] border-2 border-blue-100"
                  >
                    {char}
                  </motion.div>
                ))}
              </div>
              <button 
                onClick={() => checkWord(currentWord.word.split(''))}
                className="bg-yellow-400 text-yellow-900 px-16 py-8 rounded-full font-black text-4xl shadow-[0_10px_0_#ca8a04] active:translate-y-2 active:shadow-none transition-all border-4 border-white uppercase"
              >
                UNLOCK {currentWord.word}!
              </button>
            </motion.div>
          )}

          {gameState === 'WIN' && (
            <motion.div key="win" className="text-center px-4 h-full flex flex-col justify-center items-center">
              <motion.div 
                animate={{ 
                  y: [0, -40, 0],
                  scale: [1, 1.1, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="text-[180px] leading-none mb-10 drop-shadow-2xl"
              >
                🎊{currentWord.icon}🎊
              </motion.div>
              <h2 className="text-7xl font-black text-white mb-10 drop-shadow-lg italic uppercase tracking-tight">GREAT JOB!</h2>
              <button 
                onClick={() => setGameState('HUB')}
                className="bg-white text-blue-600 px-16 py-8 rounded-full font-black text-4xl shadow-2xl hover:bg-blue-50 transform transition active:scale-95 border-4 border-blue-200"
              >
                PLAY AGAIN
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Ocean Floor */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-yellow-200 to-yellow-100/90 border-t-4 border-yellow-300">
        <div className="flex justify-around items-end h-full px-4 pb-2 overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ skewX: [15, -15, 15], height: [50, 80, 50] }}
              transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: i * 0.4 }}
              className="w-6 bg-green-500/80 rounded-t-full origin-bottom"
            />
          ))}
        </div>
      </div>
    </div>
  );
}