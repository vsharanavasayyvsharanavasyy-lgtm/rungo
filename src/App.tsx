import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Dashboard from './components/Dashboard';
import RunningTracker from './components/RunningTracker';
import History from './components/History';
import Goals from './components/Goals';
import BottomNav from './components/BottomNav';
import { StepProvider } from './context/StepContext';

function App() {
  return (
    <StepProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
          <div className="max-w-md mx-auto bg-white shadow-xl min-h-screen relative">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/run" element={<RunningTracker />} />
                <Route path="/history" element={<History />} />
                <Route path="/goals" element={<Goals />} />
              </Routes>
            </AnimatePresence>
            <BottomNav />
          </div>
        </div>
      </Router>
    </StepProvider>
  );
}

export default App;
