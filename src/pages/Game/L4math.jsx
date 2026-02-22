import React, { useState, useEffect, useRef } from 'react';
import { Star, RefreshCw, XCircle, LayoutGrid } from 'lucide-react';
import { gameSounds } from '../../assets/Game_sound/game_sound'; 

export default function App() {
  const [gameState, setGameState] = useState('playing'); 
  const [problem, setProblem] = useState({ dividend: 0, divisor: 0, answer: 0 });
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [currentEmoji, setCurrentEmoji] = useState('🍪');
  const [showError, setShowError] = useState(false);

  const loopAudio = useRef(new Audio(gameSounds.backgroun1));
  const victoryAudio = useRef(new Audio(gameSounds.game_victory));
  const gameOverAudio = useRef(new Audio(gameSounds.game_over));

  const emojis = ['🍪', '🍎', '⚽', '🎨', '🐱', '🍦', '💎', '⭐'];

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
    // Logic: (a * b) / a = b
    const divisor = Math.floor(Math.random() * 3) + 2; // Group size (2-4)
    const answer = Math.floor(Math.random() * 4) + 2;  // Number of groups (2-5)
    const dividend = divisor * answer;                // Total objects
    
    setProblem({ dividend, divisor, answer });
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
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 to-blue-200 p-4 font-sans flex flex-col items-center">
      <div className="max-w-6xl w-full space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-white p-5 rounded-3xl shadow-xl border-b-4 border-cyan-300">
          <div className="bg-yellow-400 text-white px-5 py-2 rounded-2xl font-black text-2xl flex items-center gap-2">
            <Star className="fill-white" size={24} /> {score}
          </div>
          <h1 className="text-3xl font-black text-cyan-700 tracking-tight">GROUPING DIVISION</h1>
          <button onClick={() => {setScore(0); generateNewProblem();}} className="text-gray-400 hover:rotate-180 transition-transform duration-500">
            <RefreshCw size={30} />
          </button>
        </div>

        {/* Division Blackboard */}
        <div className="relative min-h-[500px] bg-[#0f172a] rounded-[3.5rem] border-[16px] border-[#06b6d4] shadow-2xl flex flex-col items-center justify-center p-8 overflow-hidden">
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 w-full z-10">
            
            {/* Total Objects (Dividend) */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-1 max-w-[180px] min-h-[100px] bg-white/5 p-4 rounded-2xl">
                {[...Array(problem.dividend)].map((_, i) => (
                  <span key={i} className="text-3xl drop-shadow-md">{currentEmoji}</span>
                ))}
              </div>
              <div className="bg-cyan-500 text-white text-7xl md:text-9xl font-black px-10 py-4 rounded-3xl shadow-[0_10px_0_rgb(8,145,178)] border-2 border-white/20">
                {problem.dividend}
              </div>
              <p className="text-cyan-300 font-bold text-lg uppercase">Total Items</p>
            </div>

            <span className="text-7xl font-black text-white">÷</span>

            {/* Group Size (Divisor) */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-1 items-center justify-center min-h-[100px] border-4 border-dashed border-cyan-500/30 p-4 rounded-2xl">
                {[...Array(problem.divisor)].map((_, i) => (
                  <span key={i} className="text-3xl grayscale">{currentEmoji}</span>
                ))}
              </div>
              <div className="bg-purple-500 text-white text-7xl md:text-9xl font-black px-10 py-4 rounded-3xl shadow-[0_10px_0_rgb(107,33,168)] border-2 border-white/20">
                {problem.divisor}
              </div>
              <p className="text-purple-300 font-bold text-lg uppercase">Items per Group</p>
            </div>

            <span className="text-7xl font-black text-white">=</span>

            {/* Result Area (How many groups?) */}
            <div className="flex flex-wrap justify-center gap-4 max-w-[400px] min-h-[150px] items-center">
              {gameState === 'solved' ? (
                // Show the items grouped together
                [...Array(problem.answer)].map((_, groupIdx) => (
                  <div key={groupIdx} className="bg-cyan-900/40 p-3 rounded-2xl border-2 border-cyan-400 flex flex-wrap gap-1 max-w-[100px] justify-center animate-in zoom-in shadow-lg">
                    {[...Array(problem.divisor)].map((_, objIdx) => (
                      <span key={objIdx} className="text-2xl animate-bounce">{currentEmoji}</span>
                    ))}
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center opacity-30">
                  <LayoutGrid size={80} className="text-white animate-pulse" />
                  <p className="text-white font-black text-xl">HOW MANY GROUPS?</p>
                </div>
              )}
            </div>
          </div>

          {gameState === 'solved' && (
            <div className="mt-10 flex flex-col items-center animate-in slide-in-from-bottom-8">
               <div className="bg-green-500 text-white text-9xl font-black px-16 py-4 rounded-full shadow-[0_12px_0_rgb(21,128,61)]">
                {problem.answer}
              </div>
              <div className="text-green-400 text-2xl font-black mt-4 uppercase tracking-widest">Groups Formed!</div>
            </div>
          )}
        </div>

        {/* Input UI */}
        <div className="flex flex-col items-center gap-6">
          {showError && (
            <div className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black text-2xl flex items-center gap-3 animate-shake shadow-xl">
              <XCircle size={30} />
              Count how many groups of {problem.divisor} you can make!
            </div>
          )}

          <div className="flex justify-center w-full">
            {gameState === 'solved' ? (
              <button 
                onClick={generateNewProblem} 
                className="px-20 py-8 bg-cyan-600 text-white text-4xl font-black rounded-full shadow-[0_12px_0_rgb(8,145,178)] active:translate-y-3 transition-all"
              >
                PLAY AGAIN! 🚀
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
                  className={`text-center text-8xl font-black p-6 w-52 bg-white border-8 rounded-[2rem] text-cyan-600 shadow-inner transition-all ${showError ? 'border-red-500 animate-shake' : 'border-cyan-100'}`}
                  placeholder="?"
                  autoFocus
                />
                <button type="submit" className="px-14 py-8 bg-green-500 text-white text-4xl font-black rounded-[2rem] shadow-[0_12px_0_rgb(21,128,61)] active:translate-y-2">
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