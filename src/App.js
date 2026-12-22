import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import JourneyPage from './pages/JourneyPage';
import ResumePage from './pages/ResumePage';
import './App.css';

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/resume" element={<ResumePage />} />
        {/* Every other address is a place on the one long page. */}
        <Route path="*" element={<JourneyPage />} />
      </Routes>
    </Router>
  );
}

export default App;
