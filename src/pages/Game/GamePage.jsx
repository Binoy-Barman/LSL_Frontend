import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Play, Star, ChevronLeft, Gamepad2 } from "lucide-react";
import { assets } from "../../assets/assets";   

const GAMES_DATA = [
  {
    id: "shape-talker",
    title: "Shape Talker",
    description: "Match shapes and learn names!",
    // ADD YOUR IMAGE PATH HERE
    image: assets.HeroShapegame,
    color: "#FF4757",
    link: "/l1shape",
    levels: [
      { id: 1, path: "/l1shape", status: "unlocked" },
      { id: 2, path: "/l2shape", status: "unlocked" },
      { id: 3, path: "/l3shape", status: "unlocked" },
      { id: 4, path: "/l4shape", status: "locked" },
      { id: 5, path: "/l5shape", status: "locked" },
    ]
  },
  {
    id: "math-magician",
    title: "Math Magician",
    description: "Master addition and subtraction.",
    image: assets.math_Magician_Hero,
    color: "#2ED573",
    link: "/l1math", 
    levels: [
      { id: 1, path: "/l1math", status: "unlocked" },
      { id: 2, path: "/l2math", status: "unlocked" },
      { id: 3, path: "/l3math", status: "unlocked" },
      { id: 4, path: "/l4math", status: "unlocked" },
      { id: 5, path: "/l5math", status: "locked" },
    ]
  },
   {
    id: "money",
    title: "Money Master",
    description: "Learn about coins and bills.",
    image: assets.taka,
    color: "#FFA502",
    link: "/l1taka", 
    levels: [
      { id: 1, path: "/l1taka", status: "unlocked" },
      { id: 2, path: "/l2taka", status: "unlocked" },
      { id: 3, path: "/l3taka", status: "unlocked" },
      { id: 4, path: "/l4taka", status: "locked" },
      { id: 5, path: "/l5math", status: "locked" },
    ]
  },
   {
    id: "timer-time",
    title: "Timer Time",
    description: "Learn about coins and bills.",
    image: assets.time,
    color: "#FFA502",
    link: "/l1timereading", 
    levels: [
      { id: 1, path: "/l1timereading", status: "unlocked" },
      { id: 2, path: "/l2timereading", status: "unlocked" },
      { id: 3, path: "/l3timereading", status: "unlocked" },
      { id: 4, path: "/l4timereading", status: "locked" },
      { id: 5, path: "/l5timereading", status: "locked" },
    ]
  },
  {
    id: "word-world",
    title: "Word World",
    description: "Spelling is fun and easy!",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=250&fit=crop",
    color: "#1E90FF",
    link: "#",
    levels: []
  }
];

const GamePage = () => {
  const [selectedGame, setSelectedGame] = useState(null);
  const navigate = useNavigate();

  // LEVEL SELECTION SCREEN
  if (selectedGame) {
    return (
      <div className="min-h-screen bg-[#F0FBFF] p-8 flex flex-col items-center">
        <button 
          onClick={() => setSelectedGame(null)}
          className="self-start flex items-center gap-2 text-blue-600 font-bold hover:scale-105 transition-all"
        >
          <ChevronLeft /> Back to Games
        </button>

        <div className="mt-8 text-center">
          {/* Small thumbnail of the game icon/image */}
          <img src={selectedGame.image} alt="" className="w-32 h-20 object-cover rounded-xl mx-auto mb-4 shadow-md" />
          <h2 className="text-5xl font-black text-gray-800 mb-2">{selectedGame.title}</h2>
          <p className="text-blue-500 font-bold">Choose your Level!</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mt-12 max-w-4xl">
          {selectedGame.levels.map((level) => (
            <div 
              key={level.id}
              onClick={() => level.status === "unlocked" && navigate(level.path)}
              className={`
                w-28 h-28 rounded-[2rem] flex flex-col items-center justify-center cursor-pointer transition-all duration-300
                ${level.status === "unlocked" 
                  ? "bg-white shadow-xl hover:scale-110 border-b-8 border-green-400" 
                  : "bg-gray-200 opacity-60 cursor-not-allowed border-b-8 border-gray-400"}
              `}
            >
              <span className={`text-3xl font-black ${level.status === "unlocked" ? "text-green-500" : "text-gray-500"}`}>
                {level.id}
              </span>
              {level.status === "locked" && <Lock size={18} className="mt-1 text-gray-400" />}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // MAIN LIBRARY SCREEN
  return (
    <div className="min-h-screen bg-[#F0FBFF] p-8">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-6xl font-black text-[#FF4757] mb-4 flex justify-center items-center gap-4">
          <Gamepad2 size={60} /> KIDDO GAMES
        </h1>
        <p className="text-xl text-gray-600 font-bold">Explore, Learn, and Play!</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {GAMES_DATA.map((game) => {
          const isLocked = game.link === "#";

          return (
            <div
              key={game.id}
              onClick={() => !isLocked && setSelectedGame(game)}
              className={`
                relative bg-white rounded-[35px] overflow-hidden transition-all duration-500 cursor-pointer
                ${isLocked 
                  ? "grayscale opacity-80 border-4 border-dashed border-gray-300" 
                  : "shadow-2xl hover:-translate-y-4 border-b-[10px]"}
              `}
              style={{ borderBottomColor: isLocked ? "#CBD5E0" : game.color }}
            >
              {/* GAME PHOTO */}
              <div className="w-full h-48 overflow-hidden relative">
                <img 
                  src={game.image} 
                  alt={game.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {isLocked && (
                  <div className="absolute inset-0 bg-gray-900/40 flex items-center justify-center">
                    <Lock size={48} color="white" />
                  </div>
                )}
              </div>

              {/* GAME INFO */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-black text-gray-800">{game.title}</h3>
                  {!isLocked && <Star className="text-yellow-400 fill-yellow-400" size={24} />}
                </div>
                <p className="text-gray-500 font-semibold mb-6 leading-tight">{game.description}</p>
                
                {isLocked ? (
                  <span className="text-gray-400 font-black tracking-widest text-sm uppercase">Coming Soon...</span>
                ) : (
                  <div 
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white font-bold shadow-md transition-all hover:brightness-110"
                    style={{ backgroundColor: game.color }}
                  >
                    <Play size={16} fill="white" /> PLAY NOW
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GamePage;