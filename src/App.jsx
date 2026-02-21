import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './component/Navbar';
import Footer from './component/Footer';
import Home from './pages/Home';
import Game1 from './pages/Game1';
import AddVideo from './pages/Video/Addvideo';
import AddQuiz from './pages/Video/AddQuiz';  
import TakeQuiz from './pages/Video/TakeQuiz';
import L1Shape from './pages/Game/L1Shape';
import L2Shape from './pages/Game/L2Shape';
import L3Shape from './pages/Game/L3Shape';



const App = () => {
  return (
    <div>
      <Navbar />
    

      <Routes>
        <Route path="/" element={<Home />} />
       <Route path="/game1" element={<Game1 />} />
        <Route path="/add-video" element={<AddVideo />} />
        <Route path="/add-quiz" element={<AddQuiz />} />
        <Route path="/take-quiz" element={<TakeQuiz />} />  
        <Route path="/l1shape" element={<L1Shape />} />
        <Route path="/l2shape" element={<L2Shape />} />
        <Route path="/l3shape" element={<L3Shape />} />
        
        
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
