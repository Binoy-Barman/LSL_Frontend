import React, { useState, useEffect, useRef } from 'react';
import { Star, RefreshCw, XCircle } from 'lucide-react';
import { gameSounds } from '../../assets/Game_sound/game_sound'; 

export default function App() {
  const [gameState, setGameState] = useState('playing'); // 'playing', 'solved'
  const [problem, setProblem] = useState({ a: 0, b: 0, answer: 0 });
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [currentEmoji, setCurrentEmoji] = useState('⭐');
  const [showError, setShowError] = useState(false); // For visual error message

  // --- AUDIO REFS ---
  const loopAudio = useRef(new Audio(gameSounds.backgroun1));
  const victoryAudio = useRef(new Audio(gameSounds.game_victory));
  const gameOverAudio = useRef(new Audio(gameSounds.game_over));

  const emojis = ['⭐', '✏️', '☀️', '🌸', '⚽', '🍎', '🎨', '🚀', '🐱', '🦋'];

  // Background Music Setup
  useEffect(() => {
    const music = loopAudio.current;
    music.loop = true;
    music.volume = 0.3;
    
    // Play on first interaction
    const startMusic = () => {
      music.play().catch(() => {});
      window.removeEventListener('click', startMusic);
    };
    window.addEventListener('click', startMusic);

    return () => music.pause();
  }, []);

  const generateNewProblem = () => {
    const a = Math.floor(Math.random() * 5) + 1;
    const b = Math.floor(Math.random() * 5) + 1;
    setProblem({ a, b, answer: a + b });
    setUserAnswer('');
    setGameState('playing');
    setShowError(false);
    setCurrentEmoji(emojis[Math.floor(Math.random() * emojis.length)]);
    
    // 🎵 RESTART background music when starting a new problem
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
      setShowError(false);

      // 🎵 STOP background music on victory
      loopAudio.current.pause();
      loopAudio.current.currentTime = 0; 

      // 🎵 Play Victory sound once
      victoryAudio.current.currentTime = 0;
      victoryAudio.current.play();

    } else {
      // ❌ WRONG ANSWER LOGIC
      setShowError(true);
      gameOverAudio.current.currentTime = 0;
      gameOverAudio.current.play();
      
      // Auto-hide error after 3 seconds
      setTimeout(() => setShowError(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-4 font-sans flex flex-col items-center">
      <div className="max-w-5xl w-full space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-white p-5 rounded-3xl shadow-lg border-b-4 border-indigo-200">
          <div className="bg-yellow-400 text-white px-5 py-2 rounded-2xl font-black text-2xl flex items-center gap-2">
            <Star className="fill-white" size={24} /> {score}
          </div>
          <h1 className="text-3xl font-black text-indigo-600 tracking-tight">MATH BOARD</h1>
          <button onClick={() => {setScore(0); generateNewProblem();}} className="text-gray-400 hover:rotate-90 transition-transform">
            <RefreshCw size={30} />
          </button>
        </div>

        {/* Blackboard Area */}
        <div className="relative min-h-[400px] bg-[#1a4731] rounded-[3.5rem] border-[16px] border-[#d97706] shadow-2xl flex flex-col items-center justify-center p-6 overflow-hidden">
          <div className="flex flex-wrap justify-center items-center gap-8 w-full z-10">
            {/* Number 1 */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-2 max-w-[120px] min-h-[60px] content-center">
                {[...Array(problem.a)].map((_, i) => <span key={i} className="text-4xl drop-shadow-md">{currentEmoji}</span>)}
              </div>
              <div className="bg-blue-600 text-white text-8xl font-black px-8 py-3 rounded-3xl shadow-[0_8px_0_rgb(30,58,138)]">
                {problem.a}
              </div>
            </div>

            <span className="text-7xl font-black text-yellow-400">+</span>

            {/* Number 2 */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-2 max-w-[120px] min-h-[60px] content-center">
                {[...Array(problem.b)].map((_, i) => <span key={i} className="text-4xl drop-shadow-md">{currentEmoji}</span>)}
              </div>
              <div className="bg-orange-500 text-white text-8xl font-black px-8 py-3 rounded-3xl shadow-[0_8px_0_rgb(154,52,18)]">
                {problem.b}
              </div>
            </div>

            <span className="text-7xl font-black text-yellow-400">=</span>

            {/* Result Group */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-2 max-w-[180px] min-h-[60px] bg-white/5 p-4 rounded-2xl content-center">
                {gameState === 'solved' ? (
                  [...Array(problem.answer)].map((_, i) => <span key={i} className="text-4xl animate-bounce">{currentEmoji}</span>)
                ) : (
                  <span className="text-5xl text-white/10 font-black">?</span>
                )}
              </div>
              <div className={`text-8xl font-black px-10 py-3 rounded-3xl transition-all duration-500 ${
                gameState === 'solved' ? 'bg-green-500 text-white scale-110 shadow-[0_8px_0_rgb(21,128,61)]' : 'bg-transparent border-4 border-dashed border-white/20 text-white/20'
              }`}>
                {gameState === 'solved' ? problem.answer : '?'}
              </div>
            </div>
          </div>
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dust.png')]"></div>
        </div>

        {/* Control Area */}
        <div className="flex flex-col items-center gap-4">
          {/* Visual Error Message */}
          {showError && (
            <div className="bg-red-500 text-white px-8 py-3 rounded-2xl font-bold text-xl flex items-center gap-3 animate-bounce shadow-lg border-b-4 border-red-800">
              <XCircle size={24} />
              Not quite! Count the {currentEmoji}s again!
            </div>
          )}

          <div className="flex justify-center w-full">
            {gameState === 'solved' ? (
              <button 
                onClick={generateNewProblem} 
                className="px-16 py-8 bg-indigo-600 text-white text-4xl font-black rounded-full shadow-[0_12px_0_rgb(49,46,129)] hover:translate-y-1 active:translate-y-3 transition-all"
              >
                NEXT CHALLENGE! 🚀
              </button>
            ) : (
              <form onSubmit={handleCheckAnswer} className="flex gap-4">
                <input
                  type="number"
                  value={userAnswer}
                  onChange={(e) => {
                    setUserAnswer(e.target.value);
                    if(showError) setShowError(false);
                  }}
                  className={`text-center text-7xl font-black p-6 w-44 bg-white border-8 rounded-[2rem] text-indigo-600 shadow-inner transition-colors ${showError ? 'border-red-500 animate-shake' : 'border-indigo-100'}`}
                  placeholder="?"
                  autoFocus
                />
                <button type="submit" className="px-12 py-8 bg-green-500 text-white text-4xl font-black rounded-[2rem] shadow-[0_12px_0_rgb(21,128,61)] active:translate-y-2">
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