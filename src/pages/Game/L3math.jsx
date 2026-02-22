import React, { useState, useEffect, useRef } from 'react';
import { Star, RefreshCw, XCircle, Box } from 'lucide-react';
import { gameSounds } from '../../assets/Game_sound/game_sound'; 

export default function App() {
  const [gameState, setGameState] = useState('playing'); 
  const [problem, setProblem] = useState({ a: 0, b: 0, answer: 0 });
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [currentEmoji, setCurrentEmoji] = useState('🍎');
  const [showError, setShowError] = useState(false);

  const loopAudio = useRef(new Audio(gameSounds.backgroun1));
  const victoryAudio = useRef(new Audio(gameSounds.game_victory));
  const gameOverAudio = useRef(new Audio(gameSounds.game_over));

  const emojis = ['🍎', '⚽', '🍦', '🚀', '🐱', '🍭'];

  useEffect(() => {
    const music = loopAudio.current;
    music.loop = true;
    music.volume = 0.3;
    const startMusic = () => {
      music.play().catch(() => {});
      window.removeEventListener('click', startMusic);
    };
    window.addEventListener('click', startMusic);
    return () => music.pause();
  }, []);

  const generateNewProblem = () => {
    const a = Math.floor(Math.random() * 4) + 1; // Objects (1-4)
    const b = Math.floor(Math.random() * 4) + 1; // Boxes (1-4)
    
    setProblem({ a, b, answer: a * b });
    setUserAnswer('');
    setGameState('playing');
    setShowError(false);
    setCurrentEmoji(emojis[Math.floor(Math.random() * emojis.length)]);
    loopAudio.current.play();
  };

  useEffect(() => {
    generateNewProblem();
  }, []);

  const handleCheckAnswer = (e) => {
    e.preventDefault();
    if (parseInt(userAnswer) === problem.answer) {
      setScore(s => s + 1);
      setGameState('solved');
      loopAudio.current.pause();
      victoryAudio.current.currentTime = 0;
      victoryAudio.current.play();
    } else {
      setShowError(true);
      gameOverAudio.current.currentTime = 0;
      gameOverAudio.current.play();
      setTimeout(() => setShowError(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 p-4 font-sans flex flex-col items-center">
      <div className="max-w-6xl w-full space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-white p-5 rounded-3xl shadow-xl border-b-4 border-indigo-300">
          <div className="bg-yellow-400 text-white px-5 py-2 rounded-2xl font-black text-2xl flex items-center gap-2">
            <Star className="fill-white" size={24} /> {score}
          </div>
          <h1 className="text-3xl font-black text-indigo-700 tracking-tight">BOX MULTIPLICATION</h1>
          <button onClick={() => {setScore(0); generateNewProblem();}} className="text-gray-400 hover:rotate-180 transition-transform duration-500">
            <RefreshCw size={30} />
          </button>
        </div>

        {/* Multiplication Blackboard */}
        <div className="relative min-h-[500px] bg-[#1e293b] rounded-[3.5rem] border-[16px] border-[#6366f1] shadow-2xl flex flex-col items-center justify-center p-8 overflow-hidden">
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 w-full z-10">
            
            {/* First Number: Shows Objects */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-2 min-h-[60px]">
                {[...Array(problem.a)].map((_, i) => (
                  <span key={i} className="text-5xl drop-shadow-md animate-bounce">{currentEmoji}</span>
                ))}
              </div>
              <div className="bg-pink-500 text-white text-8xl font-black px-10 py-4 rounded-3xl shadow-[0_10px_0_rgb(157,23,77)] border-2 border-white/20">
                {problem.a}
              </div>
              <p className="text-pink-300 font-bold text-lg uppercase">Objects</p>
            </div>

            <span className="text-7xl font-black text-white">×</span>

            {/* Second Number: Shows Boxes */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-2 min-h-[60px]">
                {[...Array(problem.b)].map((_, i) => (
                  <Box key={i} size={40} className="text-yellow-400" />
                ))}
              </div>
              <div className="bg-yellow-500 text-white text-8xl font-black px-10 py-4 rounded-3xl shadow-[0_10px_0_rgb(161,98,7)] border-2 border-white/20">
                {problem.b}
              </div>
              <p className="text-yellow-300 font-bold text-lg uppercase">Boxes</p>
            </div>

            <span className="text-7xl font-black text-white">=</span>

            {/* Final Result Display */}
            <div className="flex flex-wrap justify-center gap-4 max-w-[450px] p-6 bg-white/5 rounded-3xl border-4 border-dashed border-white/10 min-h-[150px] items-center">
              {gameState === 'solved' ? (
                // Show the objects inside the boxes
                [...Array(problem.b)].map((_, boxIdx) => (
                  <div key={boxIdx} className="bg-indigo-900/50 p-3 rounded-2xl border-2 border-indigo-400 flex gap-1 items-center shadow-inner animate-in zoom-in">
                    {[...Array(problem.a)].map((_, objIdx) => (
                      <span key={objIdx} className="text-3xl">{currentEmoji}</span>
                    ))}
                  </div>
                ))
              ) : (
                <div className="text-center opacity-20">
                  <p className="text-4xl font-black text-white">?</p>
                </div>
              )}
            </div>
          </div>

          {gameState === 'solved' && (
            <div className="mt-10 flex flex-col items-center animate-in slide-in-from-bottom-8">
               <div className="text-green-400 text-2xl font-black mb-2 uppercase tracking-widest">Total Count</div>
               <div className="bg-green-500 text-white text-9xl font-black px-16 py-4 rounded-full shadow-[0_12px_0_rgb(21,128,61)]">
                {problem.answer}
              </div>
            </div>
          )}
        </div>

        {/* Input/UI */}
        <div className="flex flex-col items-center gap-6">
          {showError && (
            <div className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black text-2xl flex items-center gap-3 animate-shake shadow-xl">
              <XCircle size={30} />
              Put {problem.a} {currentEmoji}s in each of the {problem.b} boxes!
            </div>
          )}

          <div className="flex justify-center w-full">
            {gameState === 'solved' ? (
              <button 
                onClick={generateNewProblem} 
                className="px-20 py-8 bg-indigo-600 text-white text-4xl font-black rounded-full shadow-[0_12px_0_rgb(49,46,129)] active:translate-y-3 transition-all"
              >
                NEW BOXES! 🚀
              </button>
            ) : (
              <form onSubmit={handleCheckAnswer} className="flex gap-4 items-center">
                <input
                  type="number"
                  value={userAnswer}
                  onChange={(e) => {
                    setUserAnswer(e.target.value);
                    if(showError) setShowError(false);
                  }}
                  className={`text-center text-8xl font-black p-6 w-52 bg-white border-8 rounded-[2.5rem] text-indigo-600 shadow-inner transition-all ${showError ? 'border-red-500 animate-shake' : 'border-indigo-100'}`}
                  placeholder="?"
                />
                <button type="submit" className="px-14 py-8 bg-green-500 text-white text-4xl font-black rounded-[2.5rem] shadow-[0_12px_0_rgb(21,128,61)] active:translate-y-2">
                  GO!
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}