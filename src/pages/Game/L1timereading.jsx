import React, { useState, useEffect } from 'react';
import { Star, RefreshCw, CheckCircle2, XCircle, Trophy, Clock as ClockIcon } from 'lucide-react';

/**
 * Clock Master: An interactive educational game for teaching time-reading.
 * Updated: Precision centered hands with improved mechanical feel.
 */
export default function L1timereading() {
  const [time, setTime] = useState({ hours: 12, minutes: 0 });
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState('playing'); // 'playing', 'correct', 'wrong'
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // Generate a new random time problem
  const generateNewProblem = () => {
    const hours = Math.floor(Math.random() * 12) + 1;
    // Difficulty: Multiples of 15 (0, 15, 30, 45)
    const minutes = [0, 15, 30, 45][Math.floor(Math.random() * 4)]; 
    const actualTime = `${hours}:${minutes === 0 ? '00' : minutes}`;
    
    const wrongOptions = new Set();
    while (wrongOptions.size < 3) {
      const h = Math.floor(Math.random() * 12) + 1;
      const m = [0, 15, 30, 45][Math.floor(Math.random() * 4)];
      const t = `${h}:${m === 0 ? '00' : m}`;
      if (t !== actualTime) wrongOptions.add(t);
    }

    const allOptions = [...wrongOptions, actualTime].sort(() => Math.random() - 0.5);
    
    setTime({ hours, minutes });
    setOptions(allOptions);
    setGameState('playing');
    setSelectedAnswer(null);
  };

  useEffect(() => {
    generateNewProblem();
  }, []);

  const handleAnswer = (answer) => {
    if (gameState !== 'playing') return;
    
    setSelectedAnswer(answer);
    const actualTime = `${time.hours}:${time.minutes === 0 ? '00' : time.minutes}`;
    
    if (answer === actualTime) {
      setScore(s => s + 1);
      setGameState('correct');
    } else {
      setGameState('wrong');
    }
  };

  // Rotation Calculations
  const minuteDegrees = (time.minutes / 60) * 360;
  // Hour hand moves slightly as minutes pass
  const hourDegrees = (time.hours % 12 / 12) * 360 + (time.minutes / 60) * 30;

  return (
    <div className="min-h-screen bg-slate-50 p-4 font-sans flex flex-col items-center select-none">
      <div className="max-w-md w-full space-y-8">
        
        {/* Header Section */}
        <div className="flex justify-between items-center bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
          <div className="bg-amber-400 text-white px-5 py-2 rounded-2xl font-black text-xl flex items-center gap-2 shadow-sm">
            <Trophy size={22} fill="white" /> {score}
          </div>
          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-black text-indigo-600 tracking-tight leading-none">CLOCK MASTER</h1>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Learning Edition</span>
          </div>
          <button 
            onClick={() => {setScore(0); generateNewProblem();}} 
            className="p-2 text-slate-400 hover:text-indigo-500 transition-all active:scale-90"
          >
            <RefreshCw size={28} />
          </button>
        </div>

        {/* Analog Clock Visual Component */}
        <div className="relative w-80 h-80 bg-white rounded-full border-[14px] border-indigo-600 shadow-2xl mx-auto flex items-center justify-center">
          {/* Decorative Inner Ring */}
          <div className="absolute inset-4 border-2 border-slate-50 rounded-full pointer-events-none" />
          
          {/* Hour Markers (1-12) */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute font-black text-slate-700 text-2xl"
              style={{
                transform: `rotate(${(i + 1) * 30}deg) translateY(-110px) rotate(-${(i + 1) * 30}deg)`
              }}
            >
              {i + 1}
            </div>
          ))}

          {/* Hand logic: 
            The height defines how long the hand is. 
            bottom: 50% places the bottom edge of the hand at the center of the clock.
            origin-bottom ensures it rotates around its bottom edge.
          */}

          {/* Hour Hand: Shorter and thicker */}
          <div 
            className="absolute bg-slate-800 rounded-full origin-bottom transition-all duration-700 cubic-bezier(0.34, 1.56, 0.64, 1)"
            style={{ 
              width: '8px',
              height: '70px',
              transform: `rotate(${hourDegrees}deg)`, 
              bottom: '50%',
              zIndex: 5,
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}
          />
          
          {/* Minute Hand: Longer and thinner */}
          <div 
            className="absolute bg-rose-500 rounded-full origin-bottom transition-all duration-700 cubic-bezier(0.34, 1.56, 0.64, 1)"
            style={{ 
              width: '5px',
              height: '105px',
              transform: `rotate(${minuteDegrees}deg)`, 
              bottom: '50%',
              zIndex: 4,
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          />

          {/* Center Hub: The pivot point cover */}
          <div className="absolute w-6 h-6 bg-indigo-900 rounded-full z-10 border-4 border-white shadow-md" />
        </div>

        {/* Question Area */}
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center gap-2">
            <ClockIcon className="text-slate-400" size={24} />
            <h2 className="text-2xl font-extrabold text-slate-800">What time is it?</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {options.map((opt) => (
              <button
                key={opt}
                disabled={gameState !== 'playing'}
                onClick={() => handleAnswer(opt)}
                className={`py-5 text-3xl font-black rounded-3xl border-b-8 transition-all active:translate-y-1 shadow-sm
                  ${selectedAnswer === opt 
                    ? (gameState === 'correct' ? 'bg-emerald-500 border-emerald-700 text-white scale-105' : 'bg-rose-500 border-rose-700 text-white animate-shake')
                    : 'bg-white border-slate-200 hover:border-indigo-300 text-indigo-600 active:bg-slate-50'}
                `}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback Messages */}
        <div className="h-32">
          {gameState !== 'playing' && (
            <div className="flex flex-col items-center gap-5 animate-in slide-in-from-bottom-4 fade-in duration-500">
              <div className={`flex items-center gap-3 text-2xl font-black ${gameState === 'correct' ? 'text-emerald-600' : 'text-rose-600'}`}>
                {gameState === 'correct' ? (
                  <><CheckCircle2 size={32} /> EXCELLENT!</>
                ) : (
                  <><XCircle size={32} /> NOT QUITE!</>
                )}
              </div>
              <button 
                onClick={generateNewProblem}
                className="w-full py-5 bg-indigo-600 text-white rounded-3xl text-2xl font-black shadow-[0_10px_0_rgb(49,46,129)] hover:brightness-110 active:shadow-none active:translate-y-2 transition-all flex items-center justify-center gap-3"
              >
                NEXT CHALLENGE ➔
              </button>
            </div>
          )}
        </div>

      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
}