import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon, RefreshCw, Trophy, CheckCircle2, Star, Smartphone, MousePointer2 } from 'lucide-react';

/**
 * Clock Buddy: Interactive Drag Edition
 * Allows kids to physically drag the clock hands to match a digital time.
 */
export default function App() {
  const [targetTime, setTargetTime] = useState({ hours: 3, minutes: 0 });
  const [userTime, setUserTime] = useState({ hours: 12, minutes: 0 });
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState('playing'); // 'playing', 'success'
  const [feedback, setFeedback] = useState('Drag the hands to match!');
  
  const clockRef = useRef(null);
  const isDragging = useRef(null); // 'hour' or 'minute'

  const generateProblem = () => {
    const h = Math.floor(Math.random() * 12) + 1;
    // Multiples of 5 for easier dragging logic
    const m = Math.floor(Math.random() * 12) * 5;
    
    setTargetTime({ hours: h, minutes: m });
    setGameState('playing');
    setFeedback('Can you match the digital time?');
  };

  useEffect(() => {
    generateProblem();
  }, []);

  // Calculate angle from center to mouse/touch position
  const getAngle = (clientX, clientY) => {
    if (!clockRef.current) return 0;
    const rect = clockRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate angle in radians, then convert to degrees
    let angle = Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
    angle += 90; // Offset to make 12 o'clock = 0 degrees
    if (angle < 0) angle += 360;
    return angle;
  };

  const handleMove = (e) => {
    if (!isDragging.current || gameState !== 'playing') return;

    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const angle = getAngle(clientX, clientY);

    if (isDragging.current === 'minute') {
      // Round to nearest 5 minutes (30 degrees = 5 mins, so 6 degrees = 1 min)
      let mins = Math.round(angle / 6);
      if (mins === 60) mins = 0;
      // Snap to 5 min intervals for better UX
      mins = Math.round(mins / 5) * 5;
      if (mins === 60) mins = 0;
      setUserTime(prev => ({ ...prev, minutes: mins }));
    } else if (isDragging.current === 'hour') {
      let hrs = Math.round(angle / 30);
      if (hrs === 0) hrs = 12;
      if (hrs > 12) hrs = 12;
      setUserTime(prev => ({ ...prev, hours: hrs }));
    }
  };

  const stopDragging = () => {
    isDragging.current = null;
    window.removeEventListener('mousemove', handleMove);
    window.removeEventListener('mouseup', stopDragging);
    window.removeEventListener('touchmove', handleMove);
    window.removeEventListener('touchend', stopDragging);
  };

  const startDragging = (type) => {
    isDragging.current = type;
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', stopDragging);
    window.addEventListener('touchmove', handleMove);
    window.addEventListener('touchend', stopDragging);
  };

  const checkAnswer = () => {
    if (userTime.hours === targetTime.hours && userTime.minutes === targetTime.minutes) {
      setScore(s => s + 1);
      setGameState('success');
      setFeedback('Perfect! You got it right!');
    } else {
      setFeedback('Not quite right yet. Keep turning!');
    }
  };

  const userMinuteDeg = (userTime.minutes / 60) * 360;
  const userHourDeg = (userTime.hours % 12 / 12) * 360 + (userTime.minutes / 60) * 30;

  const isNight = targetTime.hours >= 7 && targetTime.hours <= 11;

  return (
    <div className={`min-h-screen p-4 font-sans flex flex-col items-center transition-colors duration-1000 ${isNight ? 'bg-slate-900 text-white' : 'bg-sky-50 text-slate-800'}`}>
      <div className="max-w-md w-full space-y-6">
        
        {/* Header */}
        <div className={`flex justify-between items-center p-4 rounded-3xl shadow-lg border ${isNight ? 'bg-slate-800 border-slate-700' : 'bg-white border-white'}`}>
          <div className="flex items-center gap-2">
            <Trophy size={20} className="text-amber-500" />
            <span className="font-black text-xl">{score}</span>
          </div>
          <div className="text-center">
            <h1 className="text-lg font-black text-indigo-500 leading-none">CLOCK BUDDY</h1>
            <span className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Interactive Mode</span>
          </div>
          <button onClick={() => {setScore(0); generateProblem();}} className="text-slate-400 hover:text-rose-500">
            <RefreshCw size={24} />
          </button>
        </div>

        {/* Digital Target */}
        <div className={`p-6 rounded-[2.5rem] shadow-xl text-center space-y-3 border-4 ${isNight ? 'bg-slate-800 border-indigo-500/30' : 'bg-white border-indigo-100'}`}>
          <div className="flex justify-center gap-2 text-indigo-500">
            <Smartphone size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">Target Time</span>
          </div>
          <div className="inline-block bg-slate-100 px-6 py-2 rounded-2xl border-2 border-slate-200">
            <span className="text-5xl font-black font-mono text-slate-800 tracking-tighter">
              {targetTime.hours}:{targetTime.minutes === 0 ? '00' : targetTime.minutes < 10 ? '0' + targetTime.minutes : targetTime.minutes}
            </span>
          </div>
        </div>

        {/* Interactive Analog Clock */}
        <div 
          ref={clockRef}
          className="relative w-72 h-72 bg-white rounded-full border-[12px] border-indigo-600 shadow-2xl mx-auto flex items-center justify-center touch-none select-none"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-50 to-white rounded-full" />
          
          {/* Numbers */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute font-black text-slate-300 text-sm"
              style={{ transform: `rotate(${(i + 1) * 30}deg) translateY(-100px) rotate(-${(i + 1) * 30}deg)` }}
            >
              {i + 1}
            </div>
          ))}

          {/* Hands with drag handles */}
          {/* Hour Hand */}
          <div 
            onMouseDown={() => startDragging('hour')}
            onTouchStart={() => startDragging('hour')}
            className="absolute bg-slate-800 rounded-full origin-bottom cursor-pointer z-20 group"
            style={{ width: '10px', height: '60px', transform: `rotate(${userHourDeg}deg)`, bottom: '50%' }}
          >
            <div className="absolute -top-2 -left-1 w-3 h-3 bg-amber-400 rounded-full border-2 border-white scale-0 group-hover:scale-100 transition-transform" />
          </div>
          
          {/* Minute Hand */}
          <div 
            onMouseDown={() => startDragging('minute')}
            onTouchStart={() => startDragging('minute')}
            className="absolute bg-rose-500 rounded-full origin-bottom cursor-pointer z-10 group"
            style={{ width: '6px', height: '100px', transform: `rotate(${userMinuteDeg}deg)`, bottom: '50%' }}
          >
            <div className="absolute -top-2 -left-1 w-2.5 h-2.5 bg-amber-400 rounded-full border-2 border-white scale-0 group-hover:scale-100 transition-transform" />
          </div>

          <div className="absolute w-6 h-6 bg-indigo-900 rounded-full z-30 border-4 border-white shadow-md" />
          
          {/* Hint Icon */}
          <div className="absolute bottom-8 flex flex-col items-center opacity-20">
            <MousePointer2 size={24} />
            <span className="text-[8px] font-bold">DRAG HANDS</span>
          </div>
        </div>

        {/* Feedback & Actions */}
        <div className="text-center space-y-4">
          <p className={`font-bold text-lg ${gameState === 'success' ? 'text-emerald-500 animate-bounce' : ''}`}>
            {feedback}
          </p>
          
          {gameState === 'playing' ? (
            <button
              onClick={checkAnswer}
              className="w-full py-4 bg-indigo-600 text-white rounded-3xl font-black text-xl shadow-[0_8px_0_rgb(49,46,129)] active:shadow-none active:translate-y-2 transition-all"
            >
              CHECK TIME
            </button>
          ) : (
            <button
              onClick={generateProblem}
              className="w-full py-4 bg-emerald-500 text-white rounded-3xl font-black text-xl shadow-[0_8px_0_rgb(6,95,70)] active:shadow-none active:translate-y-2 transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 /> NEXT CHALLENGE
            </button>
          )}
        </div>

        {/* Instructions */}
        <div className={`p-4 rounded-2xl text-center text-xs font-medium ${isNight ? 'bg-slate-800/50' : 'bg-white/50'}`}>
          Touch the black hand for Hours or the red hand for Minutes. Drag them around the circle!
        </div>
      </div>
    </div>
  );
}