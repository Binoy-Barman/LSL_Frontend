import React, { useState, useEffect, useRef } from 'react';
import { Star, RefreshCw, XCircle } from 'lucide-react';
import { gameSounds } from '../../assets/Game_sound/game_sound'; 

export default function App() {
  const [gameState, setGameState] = useState('playing'); 
  const [problem, setProblem] = useState({ a: 0, b: 0, answer: 0 });
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [currentEmoji, setCurrentEmoji] = useState('🍎');
  const [showError, setShowError] = useState(false);

  // --- AUDIO REFS ---
  const loopAudio = useRef(new Audio(gameSounds.backgroun1));
  const victoryAudio = useRef(new Audio(gameSounds.game_victory));
  const gameOverAudio = useRef(new Audio(gameSounds.game_over));

  const emojis = ['🍎', '⚽', '🎨', '🚀', '🐱', '🦋', '🍦', '🚗', '🎈', '🍪'];

  // Background Music Setup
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
    let num1 = Math.floor(Math.random() * 9) + 2; // Range 2-10
    let num2 = Math.floor(Math.random() * 9) + 1; // Range 1-9

    // --- SWAP LOGIC ---
    // Ensure the first number is ALWAYS greater than or equal to the second
    if (num1 < num2) {
      let temp = num1;
      num1 = num2;
      num2 = temp;
    }

    setProblem({ a: num1, b: num2, answer: num1 - num2 });
    setUserAnswer('');
    setGameState('playing');
    setShowError(false);
    setCurrentEmoji(emojis[Math.floor(Math.random() * emojis.length)]);
    
    // Resume music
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

      // Stop loop and play victory
      loopAudio.current.pause();
      loopAudio.current.currentTime = 0; 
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
    <div className="min-h-screen bg-gradient-to-br from-red-100 to-orange-100 p-4 font-sans flex flex-col items-center">
      <div className="max-w-5xl w-full space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-white p-5 rounded-3xl shadow-lg border-b-4 border-orange-200">
          <div className="bg-orange-500 text-white px-5 py-2 rounded-2xl font-black text-2xl flex items-center gap-2 shadow-sm">
            <Star className="fill-white" size={24} /> {score}
          </div>
          <h1 className="text-3xl font-black text-orange-600 tracking-tight underline decoration-yellow-400">MINUS BOARD</h1>
          <button onClick={() => {setScore(0); generateNewProblem();}} className="text-gray-400 hover:rotate-180 transition-all duration-500">
            <RefreshCw size={30} />
          </button>
        </div>

        {/* Blackboard Area */}
        <div className="relative min-h-[450px] bg-[#1a3a47] rounded-[3.5rem] border-[16px] border-[#fbbf24] shadow-2xl flex flex-col items-center justify-center p-6 overflow-hidden">
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 w-full z-10">
            
            {/* Number 1 (Minuend) */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-2 max-w-[140px] min-h-[80px] content-center">
                {[...Array(problem.a)].map((_, i) => (
                    <span key={i} className="text-4xl drop-shadow-md animate-pulse">{currentEmoji}</span>
                ))}
              </div>
              <div className="bg-blue-600 text-white text-7xl md:text-8xl font-black px-8 py-3 rounded-3xl shadow-[0_8px_0_rgb(30,58,138)] border-2 border-white/20">
                {problem.a}
              </div>
            </div>

            <span className="text-8xl font-black text-red-400 drop-shadow-lg">-</span>

            {/* Number 2 (Subtrahend) */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-2 max-w-[140px] min-h-[80px] content-center opacity-60">
                {[...Array(problem.b)].map((_, i) => (
                    <span key={i} className="text-4xl grayscale brightness-50 line-through decoration-red-500 decoration-4">
                        {currentEmoji}
                    </span>
                ))}
              </div>
              <div className="bg-red-500 text-white text-7xl md:text-8xl font-black px-8 py-3 rounded-3xl shadow-[0_8px_0_rgb(153,27,27)] border-2 border-white/20">
                {problem.b}
              </div>
            </div>

            <span className="text-8xl font-black text-yellow-400">=</span>

            {/* Result Group */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-2 max-w-[180px] min-h-[80px] bg-black/20 p-4 rounded-2xl content-center border-2 border-dashed border-white/10">
                {gameState === 'solved' ? (
                  [...Array(problem.answer)].map((_, i) => <span key={i} className="text-4xl animate-bounce">{currentEmoji}</span>)
                ) : (
                  <span className="text-5xl text-white/10 font-black">?</span>
                )}
              </div>
              <div className={`text-7xl md:text-8xl font-black px-10 py-3 rounded-3xl transition-all duration-500 ${
                gameState === 'solved' ? 'bg-green-500 text-white scale-110 shadow-[0_8px_0_rgb(21,128,61)]' : 'bg-white/5 border-4 border-dashed border-white/20 text-white/20'
              }`}>
                {gameState === 'solved' ? problem.answer : '?'}
              </div>
            </div>
          </div>
          
          {/* Visual Texture */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dust.png')]"></div>
        </div>

        {/* Input Area */}
        <div className="flex flex-col items-center gap-4 py-4">
          {showError && (
            <div className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black text-2xl flex items-center gap-3 animate-shake shadow-xl">
              <XCircle size={30} />
              Take away {problem.b} from {problem.a}!
            </div>
          )}

          <div className="flex justify-center w-full">
            {gameState === 'solved' ? (
              <button 
                onClick={generateNewProblem} 
                className="px-20 py-8 bg-blue-600 text-white text-4xl font-black rounded-full shadow-[0_12px_0_rgb(30,58,138)] hover:translate-y-1 active:translate-y-3 transition-all"
              >
                NEXT ONE! 🚀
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
                  className={`text-center text-7xl font-black p-6 w-44 bg-white border-8 rounded-[2.5rem] text-blue-600 shadow-inner transition-all ${showError ? 'border-red-500 animate-shake bg-red-50' : 'border-blue-100'}`}
                  placeholder="?"
                  autoFocus
                />
                <button type="submit" className="px-14 py-8 bg-green-500 text-white text-4xl font-black rounded-[2.5rem] shadow-[0_12px_0_rgb(21,128,61)] active:translate-y-2 hover:bg-green-400 transition-colors">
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