import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-yellow-100 to-blue-100 p-6 sm:p-10">

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 py-12">

        {/* Text Section */}
        <div className="text-center lg:text-left space-y-8 lg:w-1/2 order-2 lg:order-1">
          <h1 className="text-5xl md:text-6xl font-extrabold text-purple-800 leading-tight">
            Welcome to <br />
            <span className="text-pink-600">Little Stars Learners ⭐</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-700 max-w-lg mx-auto lg:mx-0">
            A fun and happy place where kids learn, play, and grow 🌈  
            Learn with games 🎮, videos 📺, and exciting activities!
          </p>

          <Link to="/login">
            <button className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-extrabold rounded-full shadow-lg hover:scale-110 transition-transform duration-300">
              🚀 Start Learning
            </button>
          </Link>
        </div>

        {/* Image Section */}
        <div className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2">
          <img
            src="./src/assets/homephoto2.jpg"
            alt="Kids Learning"
            className="rounded-3xl shadow-2xl max-w-md hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 text-center max-w-7xl mx-auto">

        <div className="bg-white rounded-3xl p-8 shadow-xl hover:-translate-y-2 transition-all">
          <h3 className="text-2xl font-extrabold text-purple-700">
            🎮 Fun Learning Games
          </h3>
          <p className="text-gray-600 mt-4 text-lg">
            Play games and learn numbers, letters, and logic in a fun way!
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl hover:-translate-y-2 transition-all">
          <h3 className="text-2xl font-extrabold text-pink-600">
            📺 Learning Videos
          </h3>
          <p className="text-gray-600 mt-4 text-lg">
            Watch colorful videos and understand lessons easily.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl hover:-translate-y-2 transition-all">
          <h3 className="text-2xl font-extrabold text-blue-600">
            ✏️ Simple Exams
          </h3>
          <p className="text-gray-600 mt-4 text-lg">
            Fun quizzes and exams to check learning progress.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Home;
