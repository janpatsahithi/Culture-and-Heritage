import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout
import Navbar from './components/Layout/Navbar';

// Pages
import HomePage from './pages/Home';
import CulturalTours from './pages/Tours/CulturalTours';
import Workshops from './pages/Workshops/Workshops';
import Marketplace from './pages/Marketplace/Marketplace';

// Placeholder Pages (using separate files for structure)
import Quizzes from './pages/Gamification/Quizzes';
import InteractiveMap from './pages/InteractiveMap';
import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';

function App() {
  return (
    <Router>
      <Navbar /> 
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tours" element={<CulturalTours />} />
          <Route path="/workshops" element={<Workshops />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/map" element={<InteractiveMap />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;