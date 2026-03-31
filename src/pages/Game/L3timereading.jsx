import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon, RefreshCw, Trophy, CheckCircle2, Smartphone, Timer, Play, Cloud, Stars } from 'lucide-react';

/**
 * Clock Buddy: Interactive Drag Edition (Standard English Version)
 * Goal: Match 24h digital time on an analog clock.
 */
export default function App() {
  const [targetTime, setTargetTime] = useState({ hours: 15, minutes: 30 }); // 24h format state
  const [userTime, setUserTime] = useState({ hours: 12, minutes: 0, period: 'AM' });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameState, setGameState] = useState('menu'); // 'menu', 'playing', 'success', 'gameover'
  const [feedback, setFeedback] = useState('Set the analog clock to match the digital time!');
  
  const clockRef = useRef(null);
  const isDragging = useRef(null);
  const timerRef = useRef(null);

  // Helper to convert 24h to 12h + Period
  const convert24To12 = (h24) => {
    const period = h24 >= 12 ? 'PM' : 'AM';
    let h12 = h24 % 12;
    if (h12 === 0) h12 = 12;
    return { h12, period };
  };

  const generateProblem = () => {
    const h24 = Math.floor(Math.random() * 24); // 0 to 23
    const m = Math.floor(Math.random() * 12) * 5;
    
    setTargetTime({ hours: h24, minutes: m });
    setGameState('playing');
    setFeedback('Translate the 24-hour time to the clock hands!');
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(60);
    setGameState('playing');
    generateProblem();
  };

  useEffect(() => {
    if (gameState === 'playing' || gameState === 'success') {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setGameState('gameover');
            if (score > highScore) setHighScore(score);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [gameState, score, highScore]);

  const getAngle = (clientX, clientY) => {
    if (!clockRef.current) return 0;
    const rect = clockRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    let angle = Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;
    return angle;
  };

  const handleMove = (e) => {
    if (!isDragging.current || (gameState !== 'playing' && gameState !== 'success')) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const angle = getAngle(clientX, clientY);

    if (isDragging.current === 'minute') {
      let mins = Math.round(angle / 6);
      mins = Math.round(mins / 5) * 5;
      if (mins >= 60) mins = 0;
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
    const { h12, period } = convert24To12(targetTime.hours);
    
    const isCorrect = userTime.hours === h12 && 
                      userTime.minutes === targetTime.minutes && 
                      userTime.period === period;

    if (isCorrect) {
      setScore(s => s + 1);
      setGameState('success');
      setFeedback('Excellent! Correct time set.');
      setTimeout(() => { if (timeLeft > 0) generateProblem(); }, 800);
    } else {
      setFeedback('Try again! Check the hands and AM/PM selection.');
    }
  };

  const userMinuteDeg = (userTime.minutes / 60) * 360;
  const userHourDeg = (userTime.hours % 12 / 12) * 360 + (userTime.minutes / 60) * 30;

  const isDaytime = targetTime.hours >= 6 && targetTime.hours < 18;

  if (gameState === 'menu') {
    return (
      <div className="min-h-screen bg-sky-100 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
        <div className="bg-white p-10 rounded-[3rem] shadow-2xl max-w-sm w-full space-y-6 border-b-[12px] border-indigo-200 relative">
          <div className="bg-indigo-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
            <Timer size={40} className="text-white" />
          </div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tight">TIME DASH</h1>
          <p className="text-slate-500 font-bold leading-tight">Convert 24-hour digital time to analog and race the clock!</p>
          <button 
            onClick={startGame}
            className="w-full py-5 bg-indigo-600 text-white rounded-3xl font-black text-2xl shadow-[0_8px_0_rgb(49,46,129)] hover:translate-y-1 active:translate-y-2 active:shadow-none transition-all"
          >
            START GAME
          </button>
          {highScore > 0 && <p className="text-amber-500 font-black">High Score: {highScore}</p>}
        </div>
      </div>
    );
  }

  if (gameState === 'gameover') {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-10 rounded-[3rem] shadow-2xl max-w-sm w-full space-y-6">
          <Trophy size={80} className="text-amber-400 mx-auto" />
          <h1 className="text-4xl font-black text-slate-800 uppercase">Time's Up!</h1>
          <div className="space-y-1">
            <p className="text-slate-400 font-bold uppercase text-xs">Final Score</p>
            <p className="text-6xl font-black text-indigo-600">{score}</p>
          </div>
          <button onClick={startGame} className="w-full py-5 bg-indigo-600 text-white rounded-3xl font-black text-2xl shadow-[0_8px_0_rgb(49,46,129)] active:translate-y-2 transition-all">PLAY AGAIN</button>
          <button onClick={() => setGameState('menu')} className="text-slate-400 font-bold">MAIN MENU</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen p-4 font-sans flex flex-col items-center transition-all duration-1000 relative overflow-hidden ${isDaytime ? 'bg-sky-400' : 'bg-slate-950'}`}>
      
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
        {isDaytime ? (
          <>
            <Cloud className="absolute top-10 left-10 text-white/40 animate-pulse" size={100} />
            <Cloud className="absolute top-32 right-[-20px] text-white/60" size={120} />
            <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-yellow-200/30 rounded-full blur-3xl animate-pulse" />
          </>
        ) : (
          <>
            <Stars className="absolute top-20 left-20 text-white/20" size={40} />
            <Stars className="absolute top-60 right-20 text-white/30" size={60} />
            <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
          </>
        )}
      </div>

      <div className="max-w-md w-full space-y-4 z-10">
        {/* Header */}
        <div className="flex justify-between items-center bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/20 shadow-2xl">
          <div className="bg-white px-4 py-1 rounded-full flex items-center gap-2 shadow-lg">
            <Trophy size={18} className="text-amber-500" />
            <span className="font-black text-slate-800">{score}</span>
          </div>
          <div className={`flex items-center gap-2 px-6 py-1 rounded-full shadow-lg ${timeLeft <= 10 ? 'bg-rose-500 text-white animate-pulse' : 'bg-white text-indigo-600'}`}>
            <Timer size={18} />
            <span className="font-black">{timeLeft}s</span>
          </div>
          <button onClick={() => setGameState('menu')} className="p-2 bg-white rounded-full text-slate-400 hover:text-rose-500 shadow-lg">
            <RefreshCw size={20} />
          </button>
        </div>

        {/* Digital Target Display (24-Hour Format) */}
        <div className="bg-white p-6 rounded-[2.5rem] shadow-2xl text-center space-y-2 border-b-[8px] border-slate-200">
          <div className="flex justify-center gap-2 text-indigo-500">
            <Smartphone size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">Goal (24-Hour)</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="bg-slate-800 px-8 py-3 rounded-2xl border-4 border-slate-700 shadow-inner">
              <span className="text-6xl font-black font-mono text-emerald-400 tracking-tighter">
                {targetTime.hours < 10 ? '0' + targetTime.hours : targetTime.hours}
                <span className="animate-pulse">:</span>
                {targetTime.minutes === 0 ? '00' : targetTime.minutes < 10 ? '0' + targetTime.minutes : targetTime.minutes}
              </span>
            </div>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pt-1">Adjust hands to match this time</p>
        </div>

        {/* Analog Clock */}
        <div 
          ref={clockRef}
          className="relative w-64 h-64 bg-white rounded-full border-[12px] border-indigo-600 shadow-2xl mx-auto flex items-center justify-center touch-none select-none"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-50 to-white rounded-full" />
          
          {[...Array(12)].map((_, i) => (
            <div key={i} className="absolute font-black text-slate-400 text-xs" style={{ transform: `rotate(${(i + 1) * 30}deg) translateY(-90px) rotate(-${(i + 1) * 30}deg)` }}>
              {i + 1}
            </div>
          ))}

          {/* User Interaction Hands */}
          <div onMouseDown={() => startDragging('hour')} onTouchStart={() => startDragging('hour')} className="absolute bg-slate-800 rounded-full origin-bottom cursor-pointer z-20" style={{ width: '8px', height: '50px', transform: `rotate(${userHourDeg}deg)`, bottom: '50%' }}>
            <div className="absolute -top-2 -left-1 w-2.5 h-2.5 bg-indigo-400 rounded-full border-2 border-white" />
          </div>
          <div onMouseDown={() => startDragging('minute')} onTouchStart={() => startDragging('minute')} className="absolute bg-rose-500 rounded-full origin-bottom cursor-pointer z-10" style={{ width: '5px', height: '85px', transform: `rotate(${userMinuteDeg}deg)`, bottom: '50%' }}>
            <div className="absolute -top-2 -left-1 w-2 h-2 bg-indigo-400 rounded-full border-2 border-white" />
          </div>

          <div className="absolute w-5 h-5 bg-indigo-900 rounded-full z-40 border-4 border-white" />
          
          <div className="absolute top-12 opacity-10">
            {userTime.period === 'AM' ? <Sun size={60} /> : <Moon size={60} />}
          </div>
        </div>

        {/* Action Controls */}
        <div className="text-center space-y-4">
          <p className={`font-bold text-lg h-8 transition-all ${gameState === 'success' ? 'text-emerald-400 scale-110' : 'text-white'}`}>
            {feedback}
          </p>
          
          <div className="space-y-4">
            {/* AM/PM Selection Buttons */}
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => setUserTime(prev => ({ ...prev, period: 'AM' }))}
                className={`flex-1 py-3 rounded-2xl font-black text-lg transition-all border-b-4 ${userTime.period === 'AM' ? 'bg-amber-400 border-amber-600 text-white translate-y-1' : 'bg-white border-slate-200 text-slate-400 hover:bg-slate-50'}`}
              >
                AM
              </button>
              <button
                onClick={() => setUserTime(prev => ({ ...prev, period: 'PM' }))}
                className={`flex-1 py-3 rounded-2xl font-black text-lg transition-all border-b-4 ${userTime.period === 'PM' ? 'bg-indigo-500 border-indigo-700 text-white translate-y-1' : 'bg-white border-slate-200 text-slate-400 hover:bg-slate-50'}`}
              >
                PM
              </button>
            </div>

            <button
              onClick={checkAnswer}
              disabled={gameState === 'success'}
              className={`w-full py-4 rounded-3xl font-black text-xl border-b-8 transition-all active:border-b-0 active:translate-y-2 ${gameState === 'success' ? 'bg-emerald-500 border-emerald-700 text-white' : 'bg-white border-slate-300 text-indigo-600'}`}
            >
              {gameState === 'success' ? <CheckCircle2 className="mx-auto" /> : 'CHECK TIME'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}