import { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, Volume2 } from "lucide-react";
import { assets } from "../assets/assets";

// Character Images
const THINKING_IMG =
  assets.Thinking;
const HAPPY_IMG =
  assets.Smile;

const Game1 = () => {
  const [status, setStatus] = useState("idle"); // idle | correct | wrong
  const [isSpeaking, setIsSpeaking] = useState(false);

  const words = ["but", "not", "sound", "had"];
  const correctWord = "sound";

  const speak = (text) => {
    if (isSpeaking) return;

    setIsSpeaking(true);
    const utterance = new SpeechSynthesisUtterance(text);

    const voices = window.speechSynthesis.getVoices();
    utterance.voice =
      voices.find(
        (v) =>
          v.name.includes("Google") ||
          v.name.includes("Female") ||
          v.lang === "en-US"
      ) || voices[0];

    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleWordClick = (word) => {
    if (word === correctWord) {
      setStatus("correct");
      speak("Excellent! That is right.");
      setTimeout(() => setStatus("idle"), 2000);
    } else {
      setStatus("wrong");
      speak("Oh no, try again.");
      setTimeout(() => setStatus("idle"), 1000);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf2f8] flex flex-col items-center p-4">
      {/* Header */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-4">
        <div>
          <span className="text-sm font-bold text-pink-400 uppercase tracking-widest">
            Correct Words
          </span>
          <h1 className="text-3xl font-black text-pink-600">Word Hopper</h1>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="p-2 bg-white rounded-full shadow-md border border-pink-100"
        >
          <RotateCcw size={24} />
        </button>
      </div>

      {/* Game Card */}
      <div className="w-full max-w-4xl bg-white rounded-[40px] shadow-2xl border-b-[12px] border-pink-200 min-h-[600px] flex flex-col relative overflow-hidden">
        {/* Sound Button */}
        <div className="z-10 flex flex-col items-center pt-10">
          <button
            onClick={() => speak(correctWord)}
            className="flex items-center gap-4 bg-pink-500 hover:bg-pink-600 text-white px-12 py-6 rounded-3xl shadow-[0_8px_0_rgb(190,24,93)] active:translate-y-1 active:shadow-none"
          >
            <Volume2 size={40} />
            <span className="text-4xl font-black uppercase">
                Listen
            </span>
          </button>
          <p className="text-pink-400 font-bold animate-pulse mt-2">
            Click the word to hear the sound!
          </p>
        </div>

        {/* Character */}
        <div className="flex-grow flex items-center justify-center">
          <div className="relative">
            <div
              className={`w-72 h-72 border-8 border-pink-100 bg-white shadow-2xl overflow-hidden transition-all duration-500
              ${
                status === "correct"
                  ? "scale-110"
                  : "animate-float"
              }
              ${status === "wrong" ? "animate-shake" : ""}`}
            >
              <img
                src={status === "correct" ? HAPPY_IMG : THINKING_IMG}
                className="w-full h-full object-cover"
                alt="Character"
              />
            </div>

            {status === "correct" && (
              <div className="absolute top-0 right-0 bg-yellow-400 text-white p-4 rounded-full animate-bounce">
                <CheckCircle2 size={40} />
              </div>
            )}
            {status === "wrong" && (
              <div className="absolute top-0 left-0 bg-red-500 text-white p-4 rounded-full animate-pulse">
                <XCircle size={40} />
              </div>
            )}
          </div>
        </div>

        {/* Word Buttons */}
        <div className="p-8 bg-pink-50">
          <div className="flex flex-wrap justify-center gap-6">
            {words.map((word) => (
              <button
                key={word}
                onClick={() => handleWordClick(word)}
                className="px-10 py-5 text-2xl font-black rounded-2xl bg-white text-pink-600 border-b-[6px] border-pink-200 shadow-lg hover:scale-105 active:scale-95"
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 2;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Game1;
