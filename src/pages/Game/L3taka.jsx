import React, { useState, useEffect } from 'react';
import { 
  RotateCcw, 
  ArrowRight, 
  Wallet, 
  CheckCircle, 
  AlertCircle, 
  ShoppingBag, 
  ShoppingCart, 
  Trash2, 
  Zap,
  TrendingUp,
  Award,
  BarChart3,
  Flame,
  Star
} from 'lucide-react';
import { motion, AnimatePresence, animate } from 'framer-motion';

// --- Components ---

const Confetti = () => {
  const particles = Array.from({ length: 30 });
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
            duration: 2.5 + Math.random() * 2, 
            ease: "easeOut",
            delay: Math.random() * 0.5 
          }}
          className="absolute text-2xl"
        >
          {['৳', '⭐', '✨', '🎁', '🎂'][Math.floor(Math.random() * 5)]}
        </motion.div>
      ))}
    </div>
  );
};

const AnimatedNumber = ({ value, prefix = "৳" }) => {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const controls = animate(displayValue, value, {
      duration: 0.8,
      onUpdate: (latest) => setDisplayValue(Math.floor(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return <span>{prefix}{displayValue.toLocaleString()}</span>;
};

const ItemCard = ({ item, onAdd, disabled, isFlashSale, event }) => {
  let price = item.price;
  
  // Apply Flash Sale
  if (isFlashSale) price = Math.floor(price * 0.7);
  
  // Apply Random Event (e.g., Supply Shortage)
  if (event?.type === 'shortage' && event?.category === item.category) {
    price = Math.floor(price * 1.5);
  }
  
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.02, y: -4 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      onClick={() => onAdd({ ...item, actualPrice: price })}
      disabled={disabled}
      className={`relative p-4 border-2 rounded-2xl flex flex-col items-center text-center transition-all bg-white shadow-sm hover:shadow-md ${
        isFlashSale ? 'border-amber-400 bg-amber-50' : 'border-slate-100'
      } ${event?.type === 'shortage' && event?.category === item.category ? 'border-red-200 bg-red-50' : ''} disabled:opacity-50`}
    >
      {isFlashSale && (
        <div className="absolute -top-3 -right-2 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-full shadow-lg flex items-center gap-1 z-20">
          <Zap size={10} fill="currentColor" /> 30% OFF
        </div>
      )}
      {event?.type === 'shortage' && event?.category === item.category && (
        <div className="absolute -top-3 -left-2 bg-red-800 text-white text-[10px] font-black px-2 py-1 rounded-full shadow-lg flex items-center gap-1 z-20">
          <TrendingUp size={10} /> PRICE HIKE
        </div>
      )}
      <span className="text-4xl mb-2">{item.icon}</span>
      <span className="text-xs font-bold text-slate-600 block truncate w-full">{item.name}</span>
      <span className={`text-sm font-black ${isFlashSale ? 'text-emerald-600' : event?.type === 'shortage' && event?.category === item.category ? 'text-red-700' : 'text-slate-700'}`}>
        ৳{price}
      </span>
    </motion.button>
  );
};

const L3taka = () => {
  const shopItems = [
    { id: 1, name: 'Balloons (Pack)', price: 150, icon: '🎈', category: 'Party' },
    { id: 2, name: 'Birthday Cake', price: 1200, icon: '🎂', category: 'Food' },
    { id: 3, name: 'Juice Boxes', price: 450, icon: '🧃', category: 'Food' },
    { id: 4, name: 'Party Hats', price: 200, icon: '🥳', category: 'Party' },
    { id: 5, name: 'Pizza Party', price: 1800, icon: '🍕', category: 'Food' },
    { id: 6, name: 'Sparklers', price: 100, icon: '✨', category: 'Party' },
    { id: 7, name: 'Gift Bags', price: 600, icon: '🎁', category: 'Party' },
    { id: 8, name: 'Cool Speakers', price: 2500, icon: '🔊', category: 'Tech' },
    { id: 9, name: 'Camera', price: 4500, icon: '📷', category: 'Tech' },
    { id: 10, name: 'Candy Bowl', price: 300, icon: '🍬', category: 'Food' },
    { id: 11, name: 'Glow Sticks', price: 250, icon: '🌈', category: 'Party' },
    { id: 12, name: 'Projector', price: 5500, icon: '📽️', category: 'Tech' },
    { id: 13, name: 'Magic Show', price: 3000, icon: '🪄', category: 'Party' },
    { id: 14, name: 'Ice Cream Tub', price: 500, icon: '🍦', category: 'Food' },
  ];

  const questTypes = [
    { title: "Birthday Party", budget: 4000, goal: "Buy 5 items", itemsNeeded: 5 },
    { title: "School Club Setup", budget: 8000, goal: "Buy 8 items", itemsNeeded: 8 },
    { title: "Summer Picnic", budget: 2000, goal: "Max Value Shopping", itemsNeeded: 4 }
  ];

  const [quest, setQuest] = useState(questTypes[0]);
  const [cart, setCart] = useState([]);
  const [gameState, setGameState] = useState('playing'); // playing | success | over
  const [flashSaleId, setFlashSaleId] = useState(null);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [score, setScore] = useState(0);

  const subtotal = cart.reduce((sum, item) => sum + item.actualPrice, 0);
  const remaining = quest.budget - subtotal;
  const isOverBudget = remaining < 0;

  // Combo Bonus Logic: 3 items of same category = ৳200 cashback
  const getCombos = () => {
    const counts = cart.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {});
    return Object.values(counts).filter(c => c >= 3).length;
  };
  const comboDiscount = getCombos() * 200;
  const finalTotal = Math.max(0, subtotal - comboDiscount);
  const finalRemaining = quest.budget - finalTotal;

  useEffect(() => {
    // Dynamic Events Interval
    const interval = setInterval(() => {
      const chance = Math.random();
      if (chance > 0.7) {
        // Trigger Flash Sale
        const randomId = shopItems[Math.floor(Math.random() * shopItems.length)].id;
        setFlashSaleId(randomId);
        setTimeout(() => setFlashSaleId(null), 10000);
      } else if (chance > 0.4) {
        // Trigger Market Event
        const categories = ['Food', 'Party', 'Tech'];
        setCurrentEvent({
          type: 'shortage',
          category: categories[Math.floor(Math.random() * categories.length)],
          msg: "Supply Shortage! Price Spike!"
        });
        setTimeout(() => setCurrentEvent(null), 12000);
      }
    }, 18000);
    return () => clearInterval(interval);
  }, []);

  const addToCart = (item) => {
    if (gameState !== 'playing') return;
    setCart([...cart, { ...item, cartId: Math.random() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const calculateFinalScore = () => {
    let base = cart.length * 100;
    let budgetBonus = Math.floor(finalRemaining / 10);
    let comboBonus = getCombos() * 500;
    return base + budgetBonus + comboBonus;
  };

  const finishShopping = () => {
    if (finalRemaining < 0) {
      setGameState('over');
    } else {
      setScore(calculateFinalScore());
      setGameState('success');
    }
  };

  const startNewQuest = () => {
    const nextQuest = questTypes[Math.floor(Math.random() * questTypes.length)];
    setQuest(nextQuest);
    setCart([]);
    setGameState('playing');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-2 sm:p-6 font-sans text-slate-800">
      {/* Scrollbar and custom utility styles */}
      <style>
        {`
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        `}
      </style>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main Shop Area */}
        <div className="lg:col-span-8 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-slate-200"
          >
            {/* Header */}
            <div className="bg-slate-900 p-6 text-white relative overflow-hidden">
              <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h1 className="text-2xl font-black uppercase flex items-center gap-3">
                    <TrendingUp className="text-emerald-400" /> Taka Budget Quest
                  </h1>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded-md uppercase tracking-widest">
                      {quest.title}
                    </span>
                    <span className="text-[10px] font-bold bg-emerald-500 text-emerald-950 px-2 py-1 rounded-md uppercase tracking-widest">
                      Budget: ৳{quest.budget}
                    </span>
                  </div>
                </div>
                {gameState === 'playing' && currentEvent && (
                  <motion.div 
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="bg-red-600 px-4 py-2 rounded-xl flex items-center gap-2 animate-pulse"
                  >
                    <Flame size={16} />
                    <span className="text-xs font-black uppercase tracking-tighter">{currentEvent.category} {currentEvent.msg}</span>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Shop Grid */}
            <div className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {shopItems.map((item) => (
                  <ItemCard 
                    key={item.id} 
                    item={item} 
                    onAdd={addToCart} 
                    disabled={gameState !== 'playing'}
                    isFlashSale={flashSaleId === item.id}
                    event={currentEvent}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Post-Game Analysis View */}
          <AnimatePresence>
            {gameState !== 'playing' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-[2rem] p-8 shadow-2xl border-2 border-emerald-100"
              >
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="text-center md:text-left flex-1">
                    <h2 className="text-3xl font-black text-slate-800 mb-2">
                      {gameState === 'success' ? 'Quest Successful!' : 'Budget Overspent!'}
                    </h2>
                    <p className="text-slate-500 font-medium mb-6 italic">"A shopkeeper's skill is in the balance."</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-slate-50 p-4 rounded-2xl">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Items Purchased</p>
                        <p className="text-2xl font-black text-slate-800">{cart.length}</p>
                      </div>
                      <div className="bg-emerald-50 p-4 rounded-2xl">
                        <p className="text-[10px] font-bold text-emerald-600 uppercase">Total Score</p>
                        <p className="text-2xl font-black text-emerald-700">{score}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 w-full bg-slate-50 rounded-3xl p-6 border border-slate-200">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <BarChart3 size={16} /> Spending Breakdown
                    </h3>
                    <div className="space-y-4">
                      {['Food', 'Party', 'Tech'].map(cat => {
                        const amount = cart.filter(i => i.category === cat).reduce((s, i) => s + i.actualPrice, 0);
                        const perc = (amount / quest.budget) * 100;
                        return (
                          <div key={cat}>
                            <div className="flex justify-between text-xs font-bold mb-1">
                              <span>{cat}</span>
                              <span>৳{amount}</span>
                            </div>
                            <div className="w-full bg-slate-200 h-2 rounded-full">
                              <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${Math.min(perc, 100)}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={startNewQuest}
                  className="mt-8 w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:bg-slate-800 transition-all"
                >
                  Start New Challenge <ArrowRight size={20} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar: Cart & Stats */}
        <div className="lg:col-span-4 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[2rem] shadow-xl p-6 border border-slate-200 sticky top-6"
          >
            {gameState === 'success' && <Confetti />}

            {/* Live Budget Tracker */}
            <div className="mb-6">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Available Funds</p>
                  <p className={`text-3xl font-black tabular-nums ${finalRemaining < 0 ? 'text-red-600' : 'text-slate-800'}`}>
                    <AnimatedNumber value={finalRemaining} />
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cart Total</p>
                  <p className="text-lg font-bold text-slate-600">৳{finalTotal}</p>
                </div>
              </div>
              <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden border border-slate-200">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((finalTotal / quest.budget) * 100, 100)}%` }}
                  className={`h-full ${finalRemaining < 0 ? 'bg-red-500' : 'bg-emerald-500'}`}
                />
              </div>
              {comboDiscount > 0 && (
                <div className="mt-3 flex items-center gap-2 text-emerald-600 text-[10px] font-black bg-emerald-50 p-2 rounded-lg border border-emerald-100">
                  <Star size={12} fill="currentColor" /> COMBO BONUS: -৳{comboDiscount} APPLIED!
                </div>
              )}
            </div>

            {/* Cart List */}
            <div className="mb-6">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <ShoppingCart size={14} /> Shop Cart ({cart.length})
              </h3>
              <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                {cart.length === 0 ? (
                  <div className="py-10 text-center text-slate-300 text-sm italic">Add items from the shop...</div>
                ) : (
                  <AnimatePresence>
                    {cart.map((item) => (
                      <motion.div 
                        key={item.cartId}
                        layout
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex items-center justify-between p-2 bg-slate-50 rounded-xl border border-slate-100"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{item.icon}</span>
                          <div>
                            <p className="text-[10px] font-bold text-slate-700">{item.name}</p>
                            <p className="text-xs font-black text-emerald-600">৳{item.actualPrice}</p>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(item.cartId)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </div>

            {/* Game Controls */}
            {gameState === 'playing' && (
              <div className="space-y-3">
                <button 
                  onClick={finishShopping}
                  disabled={cart.length === 0}
                  className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm uppercase shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  Submit Budget <CheckCircle size={18} />
                </button>
                <button 
                  onClick={() => setCart([])}
                  className="w-full py-3 bg-white border-2 border-slate-200 text-slate-400 rounded-2xl font-black text-xs uppercase hover:bg-slate-50 transition-colors"
                >
                  Reset Cart
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default L3taka;