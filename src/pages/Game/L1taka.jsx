import React, { useState, useEffect } from 'react';
import { RotateCcw, ArrowRight, Wallet, CheckCircle, AlertCircle, ShoppingBag, Undo2 } from 'lucide-react';
import { motion, AnimatePresence, animate } from 'framer-motion';

// --- Components ---

const Confetti = () => {
  const particles = Array.from({ length: 25 });
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "100%", x: "50%", scale: 0, opacity: 1 }}
          animate={{ 
            y: "-100%", 
            x: `${Math.random() * 100}%`,
            scale: [0, 1.5, 0],
            rotate: [0, 360],
            opacity: [1, 1, 0]
          }}
          transition={{ 
            duration: 2 + Math.random() * 2, 
            ease: "easeOut",
            delay: Math.random() * 0.5 
          }}
          className="absolute text-2xl"
        >
          {['৳', '⭐', '✨', '🎊'][Math.floor(Math.random() * 4)]}
        </motion.div>
      ))}
    </div>
  );
};

const AnimatedNumber = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const controls = animate(displayValue, value, {
      duration: 0.6,
      onUpdate: (latest) => setDisplayValue(Math.floor(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return <span>৳{displayValue.toLocaleString()}</span>;
};

const TakaNote = ({ value, onClick, disabled }) => {
  const colors = {
    1: 'bg-orange-100 border-orange-400 text-orange-800',
    2: 'bg-orange-200 border-orange-500 text-orange-900',
    5: 'bg-green-100 border-green-400 text-green-800',
    10: 'bg-pink-100 border-pink-400 text-pink-800',
    20: 'bg-emerald-100 border-emerald-500 text-emerald-900',
    50: 'bg-blue-100 border-blue-400 text-blue-800',
    100: 'bg-blue-200 border-blue-600 text-blue-900',
    200: 'bg-yellow-100 border-yellow-500 text-yellow-900',
    500: 'bg-purple-100 border-purple-500 text-purple-900',
    1000: 'bg-red-100 border-red-500 text-red-900',
  };

  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.05, y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      onClick={() => onClick(value)}
      disabled={disabled}
      className={`${colors[value] || 'bg-gray-100'} border-2 rounded-xl p-3 w-full h-16 sm:h-20 flex flex-col items-center justify-center shadow-sm hover:shadow-lg transition-all disabled:opacity-40 relative overflow-hidden group`}
    >
      <div className="absolute inset-0 bg-white opacity-0 group-active:opacity-20 transition-opacity" />
      <span className="text-[8px] absolute top-1 left-1 opacity-40 font-serif font-bold">BANGLADESH BANK</span>
      <span className="flex items-center gap-1 z-10">
        <span className="text-lg">৳</span>{value}
      </span>
      <span className="text-[8px] absolute bottom-1 right-1 opacity-40 italic uppercase tracking-tighter">Legal Tender</span>
    </motion.button>
  );
};

const App = () => {
  const denominations = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
  
  const items = [
    { name: 'Candy', price: 5, icon: '🍬' },
    { name: 'Chocolate Bar', price: 25, icon: '🍫' },
    { name: 'Fruit Juice', price: 45, icon: '🧃' },
    { name: 'Sketch Book', price: 120, icon: '🎨' },
    { name: 'Toy Car', price: 350, icon: '🚗' },
    { name: 'Backpack', price: 850, icon: '🎒' },
    { name: 'Cricket Bat', price: 1500, icon: '🏏' },
    { name: 'Smart Watch', price: 2800, icon: '⌚' },
    { name: 'Headphones', price: 3500, icon: '🎧' },
    { name: 'Bicycle', price: 7500, icon: '🚲' },
  ];

  const [currentItem, setCurrentItem] = useState(items[0]);
  const [paidNotes, setPaidNotes] = useState([]);
  const [gameState, setGameState] = useState('playing'); // playing | success | over

  const currentTotal = paidNotes.reduce((a, b) => a + b, 0);
  const remaining = currentItem.price - currentTotal;

  const startNewLevel = () => {
    const randomItem = items[Math.floor(Math.random() * items.length)];
    setCurrentItem(randomItem);
    setPaidNotes([]);
    setGameState('playing');
  };

  useEffect(() => {
    startNewLevel();
  }, []);

  const handleAddTaka = (value) => {
    if (gameState !== 'playing') return;

    const newTotal = currentTotal + value;
    const nextPaid = [...paidNotes, value];
    setPaidNotes(nextPaid);

    if (newTotal === currentItem.price) {
      setGameState('success');
    } else if (newTotal > currentItem.price) {
      setGameState('over');
    }
  };

  const undoLast = () => {
    if (paidNotes.length === 0 || gameState !== 'playing') return;
    setPaidNotes(paidNotes.slice(0, -1));
  };

  const resetCount = () => {
    setPaidNotes([]);
    setGameState('playing');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-2 sm:p-6 font-sans text-slate-800">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200 relative"
      >
        {gameState === 'success' && <Confetti />}

        {/* Header */}
        <div className="bg-emerald-900 p-6 text-white text-center relative">
          <h1 className="text-2xl font-black tracking-tight uppercase">Taka Shop</h1>
          <p className="text-xs opacity-75 font-bold tracking-widest uppercase">Counting Challenge</p>
        </div>

        {/* Shop Display */}
        <div className="p-8 text-center bg-emerald-50/40 border-b border-emerald-100">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentItem.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center"
            >
              <div className="text-8xl mb-4 drop-shadow-md">{currentItem.icon}</div>
              <h2 className="text-xl font-bold text-slate-600 mb-4">{currentItem.name}</h2>
              <div className="bg-white px-8 py-3 rounded-full shadow-lg border-2 border-emerald-600 inline-flex items-center gap-3">
                <span className="text-slate-400 font-bold text-xs uppercase">Price</span>
                <span className="text-4xl font-black text-emerald-700">
                  ৳{currentItem.price.toLocaleString()}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Payment Summary */}
        <div className="p-6">
          <div className="bg-slate-100 rounded-3xl p-5 border border-slate-200 shadow-inner">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-700 rounded-lg text-white">
                  <Wallet size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Your Payment</p>
                  <div className={`text-3xl font-black tabular-nums transition-colors ${gameState === 'over' ? 'text-red-600' : 'text-slate-800'}`}>
                    <AnimatedNumber value={currentTotal} />
                  </div>
                </div>
              </div>

              {/* Functional Undo Button */}
              {gameState === 'playing' && (
                <motion.button 
                  whileTap={{ scale: 0.9 }}
                  onClick={undoLast}
                  disabled={paidNotes.length === 0}
                  className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-300 text-slate-600 text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Undo2 size={18} />
                  <span>Undo</span>
                </motion.button>
              )}
            </div>

            {/* Note History */}
            <div className="flex flex-wrap gap-2 min-h-[40px] pt-4 border-t border-slate-200">
              {paidNotes.length === 0 ? (
                <span className="text-slate-400 text-sm italic">Tap notes below to pay...</span>
              ) : (
                <AnimatePresence>
                  {paidNotes.map((note, idx) => (
                    <motion.span
                      key={`${idx}-${note}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="bg-white border border-slate-300 text-emerald-800 px-3 py-1 rounded-lg font-black text-sm shadow-sm"
                    >
                      ৳{note}
                    </motion.span>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Remaining Logic */}
            {gameState === 'playing' && currentTotal > 0 && (
              <div className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded-xl text-center font-bold text-sm shadow-md animate-pulse">
                Remaining: ৳{remaining.toLocaleString()}
              </div>
            )}
          </div>
        </div>

        {/* Feedback Section */}
        <div className="px-6 pb-4">
          <AnimatePresence mode="wait">
            {gameState === 'success' && (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-emerald-100 border-2 border-emerald-400 p-4 rounded-2xl flex items-center gap-4 text-emerald-800"
              >
                <CheckCircle size={32} className="shrink-0" />
                <div>
                  <p className="font-black text-lg leading-tight">Excellent!</p>
                  <p className="text-sm font-medium">You paid the exact amount.</p>
                </div>
              </motion.div>
            )}

            {gameState === 'over' && (
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="bg-red-100 border-2 border-red-400 p-4 rounded-2xl flex items-center gap-4 text-red-800"
              >
                <AlertCircle size={32} className="shrink-0" />
                <div>
                  <p className="font-black text-lg leading-tight">Too Much!</p>
                  <p className="text-sm font-medium italic">Overpaid by ৳{(currentTotal - currentItem.price).toLocaleString()}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notes Selection */}
        <div className="px-6 pb-6">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {denominations.map((val) => (
              <TakaNote 
                key={val} 
                value={val} 
                onClick={handleAddTaka} 
                disabled={gameState !== 'playing'}
              />
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
          <button 
            onClick={resetCount}
            className="flex-1 py-4 bg-white border-2 border-slate-300 rounded-2xl font-black text-slate-500 hover:bg-slate-100 transition-colors uppercase text-xs tracking-widest"
          >
            Reset
          </button>
          <button 
            onClick={startNewLevel}
            className={`flex-[2] py-4 rounded-2xl font-black text-white shadow-xl flex items-center justify-center gap-2 uppercase text-sm tracking-widest transition-all ${
              gameState === 'success' ? 'bg-emerald-600 shadow-emerald-200 scale-105' : 'bg-slate-800 shadow-slate-300'
            }`}
          >
            {gameState === 'success' ? 'Next Item' : 'Skip Item'} <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>

      <div className="mt-8 text-center text-slate-400">
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
          <ShoppingBag size={14} className="text-emerald-600" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Practice makes perfect!</span>
        </div>
      </div>
    </div>
  );
};

export default App;