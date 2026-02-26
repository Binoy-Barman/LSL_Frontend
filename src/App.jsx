import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './component/Navbar';
import Footer from './component/Footer';
import Home from './pages/Home';
import AddVideo from './pages/Video/Addvideo';
import AddQuiz from './pages/Video/AddQuiz';  
import TakeQuiz from './pages/Video/TakeQuiz';
import L1Shape from './pages/Game/L1Shape';
import L2Shape from './pages/Game/L2Shape';
import L3Shape from './pages/Game/L3Shape';
import L1Math from './pages/Game/L1math';
import L2Math from './pages/Game/L2math';
import L3Math from './pages/Game/L3math';
import L4Math from './pages/Game/L4math';
import GamePage from './pages/Game/GamePage';
import L1taka from './pages/Game/L1taka';
import L2taka from './pages/Game/L2taka';
import L3taka from './pages/Game/L3taka';
import L4Shape from './pages/Game/L4Shape';
import L1letter from './pages/Game/L1letter';
import L1timereading from './pages/Game/L1timereading';



const App = () => {
  return (
    <div>
      <Navbar />
    

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-video" element={<AddVideo />} />
        <Route path="/add-quiz" element={<AddQuiz />} />
        <Route path="/take-quiz" element={<TakeQuiz />} />  
        <Route path="/l1shape" element={<L1Shape />} />
        <Route path="/l2shape" element={<L2Shape />} />
        <Route path="/l3shape" element={<L3Shape />} />
        <Route path="/l1math" element={<L1Math />} />
        <Route path="/l2math" element={<L2Math />} />
        <Route path="/l3math" element={<L3Math />} />
        <Route path="/l4math" element={<L4Math />} />
        <Route path="/gamepage" element={<GamePage />} />
        <Route path="/l1taka" element={<L1taka />} />
        <Route path="/l2taka" element={<L2taka />} />
        <Route path="/l3taka" element={<L3taka />} />
        <Route path="/l4shape" element={<L4Shape />} />
        <Route path="/l1letter" element={<L1letter />} />
        <Route path="/l1timereading" element={<L1timereading />} /> 

    

        
        
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
