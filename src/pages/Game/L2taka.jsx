import React, { useState, useEffect } from 'react';
import { RotateCcw, ArrowRight, Wallet, CheckCircle, AlertCircle, ShoppingBag, Undo2, HandCoins } from 'lucide-react';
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
        <span className="text-lg font-bold">৳</span>{value}
      </span>
      <span className="text-[8px] absolute bottom-1 right-1 opacity-40 italic uppercase tracking-tighter">Legal Tender</span>
    </motion.button>
  );
};

const L2taka = () => {
  const denominations = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
  
  const items = [
    { name: 'Candy', price: 5, icon: '🍬' },
    { name: 'Chocolate Bar', price: 25, icon: '🍫' },
    { name: 'Fruit Juice', price: 45, icon: '🧃' },
    { name: 'Toy Car', price: 350, icon: '🚗' },
    { name: 'Cricket Bat', price: 1500, icon: '🏏' },
    { name: 'Bicycle', price: 7500, icon: '🚲' },
  ];

  const buyers = [
    { name: 'Rahim', emoji: '🧑‍🚀' },
    { name: 'Sara', emoji: '👧' },
    { name: 'Uncle Karim', emoji: '👴' },
    { name: 'Mina', emoji: '👩' },
  ];

  const [scenario, setScenario] = useState({
    item: items[0],
    buyer: buyers[0],
    payment: 10
  });
  
  const [givenChange, setGivenChange] = useState([]);
  const [gameState, setGameState] = useState('playing'); // playing | success | error

  const targetChange = scenario.payment - scenario.item.price;
  const currentTotalChange = givenChange.reduce((a, b) => a + b, 0);

  const startNewLevel = () => {
    const item = items[Math.floor(Math.random() * items.length)];
    const buyer = buyers[Math.floor(Math.random() * buyers.length)];
    
    // Logic to ensure payment is always greater than price
    const possiblePayments = [10, 20, 50, 100, 200, 500, 1000, 5000, 10000].filter(p => p > item.price);
    const payment = possiblePayments[0] || (Math.ceil(item.price / 100) * 100 + 100);

    setScenario({ item, buyer, payment });
    setGivenChange([]);
    setGameState('playing');
  };

  useEffect(() => {
    startNewLevel();
  }, []);

  const handleGiveChange = (value) => {
    if (gameState !== 'playing') return;

    const nextChange = [...givenChange, value];
    setGivenChange(nextChange);
    const newTotal = currentTotalChange + value;

    if (newTotal === targetChange) {
      setGameState('success');
    } else if (newTotal > targetChange) {
      setGameState('error');
    }
  };

  const undoLast = () => {
    if (givenChange.length === 0 || gameState !== 'playing') return;
    setGivenChange(givenChange.slice(0, -1));
  };

  return (
    <div className="min-h-screen bg-slate-100 p-2 sm:p-6 font-sans text-slate-800 flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200 relative"
      >
        {gameState === 'success' && <Confetti />}

        {/* Header */}
        <div className="bg-blue-900 p-4 text-white text-center relative">
          <h1 className="text-xl font-black tracking-tight uppercase flex items-center justify-center gap-2">
            <HandCoins size={20} /> Taka Change Challenge
          </h1>
          <p className="text-[10px] opacity-75 font-bold tracking-widest uppercase">The Shopkeeper Simulation</p>
        </div>

        {/* Buyer & Scenario Display */}
        <div className="p-6 bg-gradient-to-b from-blue-50 to-white border-b border-blue-100">
          <div className="flex items-center gap-4 justify-center mb-6">
            <motion.div 
              animate={gameState === 'error' ? { x: [-5, 5, -5, 5, 0] } : { y: [0, -5, 0] }}
              transition={{ duration: 0.5, repeat: gameState === 'playing' ? Infinity : 0 }}
              className="text-6xl bg-white p-4 rounded-full shadow-sm border-2 border-blue-200 relative"
            >
              {scenario.buyer.emoji}
              <div className="absolute -top-2 -right-2 bg-yellow-400 text-[10px] font-black px-2 py-1 rounded-full border border-yellow-600 text-yellow-900 uppercase">
                Buyer
              </div>
            </motion.div>
            
            <div className="relative">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 text-sm font-medium italic relative">
                {gameState === 'playing' && (
                  <p>
                    "Hi! I want to buy this <span className="font-bold text-blue-700">{scenario.item.name}</span>. 
                    It's ৳{scenario.item.price}. I'm giving you ৳{scenario.payment}. Change please!"
                  </p>
                )}
                {gameState === 'success' && <p className="text-emerald-600 font-bold">"Thank you! That's exactly ৳{targetChange} back. Have a nice day!"</p>}
                {gameState === 'error' && <p className="text-red-600 font-bold">"Wait... that's too much change! Try again!"</p>}
                {/* Speech bubble arrow */}
                <div className="absolute top-1/2 -left-2 w-4 h-4 bg-white border-l border-b border-slate-200 rotate-45 -translate-y-1/2"></div>
              </div>
            </div>
          </div>

          <div className="flex justify-around items-center bg-slate-50 p-3 rounded-2xl border border-dashed border-slate-300">
            <div className="text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Item Price</p>
              <p className="text-lg font-black text-slate-700">৳{scenario.item.price}</p>
            </div>
            <div className="text-2xl text-slate-300">|</div>
            <div className="text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Customer Paid</p>
              <p className="text-lg font-black text-blue-700">৳{scenario.payment}</p>
            </div>
            <div className="text-2xl text-slate-300">|</div>
            <div className="text-center">
              <p className="text-[10px] font-bold text-emerald-600 uppercase">Return Change</p>
              <p className="text-xl font-black text-emerald-700">৳{targetChange}</p>
            </div>
          </div>
        </div>

        {/* Change Tray */}
        <div className="p-6">
          <div className="bg-amber-50 rounded-3xl p-5 border-2 border-amber-200 shadow-inner min-h-[160px]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-black text-amber-700 uppercase tracking-widest flex items-center gap-2">
                <RotateCcw size={14} /> The Change Tray
              </h3>
              <div className="text-right">
                <p className="text-[10px] font-bold text-amber-600 uppercase">In Tray</p>
                <p className={`text-2xl font-black tabular-nums ${gameState === 'error' ? 'text-red-600' : 'text-amber-900'}`}>
                  <AnimatedNumber value={currentTotalChange} />
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 min-h-[60px] p-2 bg-white/50 rounded-xl border border-amber-100">
              <AnimatePresence>
                {givenChange.map((note, idx) => (
                  <motion.div
                    key={`${idx}-${note}`}
                    initial={{ scale: 0, y: -20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="bg-amber-200 border border-amber-400 text-amber-900 px-3 py-1 rounded-lg font-black text-sm shadow-sm"
                  >
                    ৳{note}
                  </motion.div>
                ))}
              </AnimatePresence>
              {givenChange.length === 0 && (
                <span className="text-amber-400/60 text-sm italic m-auto font-medium tracking-tight">
                  Drag change here (Tap notes below)
                </span>
              )}
            </div>
            
            {gameState === 'playing' && currentTotalChange > 0 && (
              <div className="mt-3 flex justify-between items-center">
                <p className="text-[10px] font-bold text-amber-600">Left to pay: ৳{targetChange - currentTotalChange}</p>
                <button onClick={undoLast} className="text-xs font-bold text-amber-700 underline underline-offset-2 flex items-center gap-1">
                  <Undo2 size={12} /> Oops, take one back
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Denominations */}
        <div className="px-6 pb-6">
          <p className="text-[10px] font-black text-slate-400 mb-3 text-center uppercase tracking-widest">Dispense Money</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {denominations.map((val) => (
              <TakaNote 
                key={val} 
                value={val} 
                onClick={handleGiveChange} 
                disabled={gameState !== 'playing'}
              />
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
          <button 
            onClick={() => { setGivenChange([]); setGameState('playing'); }}
            className="flex-1 py-3 bg-white border-2 border-slate-300 rounded-2xl font-black text-slate-500 hover:bg-slate-100 transition-colors uppercase text-xs"
          >
            Clear Tray
          </button>
          <button 
            onClick={startNewLevel}
            className={`flex-[2] py-4 rounded-2xl font-black text-white shadow-xl flex items-center justify-center gap-2 uppercase text-sm transition-all ${
              gameState === 'success' ? 'bg-emerald-600 scale-105' : 'bg-slate-800'
            }`}
          >
            {gameState === 'success' ? 'Next Customer' : 'Skip Scenario'} <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>

      <div className="mt-6 flex gap-4">
        <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200 flex items-center gap-2">
          <ShoppingBag size={14} className="text-blue-600" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Shopkeeper Mode</span>
        </div>
      </div>
    </div>
  );
};

export default L2taka;