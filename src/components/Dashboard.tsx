import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Target, Flame, MapPin, Clock, TrendingUp } from 'lucide-react';
import { useSteps } from '../context/StepContext';
import StepCounter from './StepCounter';
import ProgressRing from './ProgressRing';
import QuickStats from './QuickStats';
import MotivationalCard from './MotivationalCard';
import AdBanner from './AdBanner';

const Dashboard: React.FC = () => {
  const { steps, dailyGoal, caloriesBurned, todayDistance } = useSteps();
  const [timeOfDay, setTimeOfDay] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const progressPercentage = (steps / dailyGoal) * 100;

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Determine time of day greeting
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setTimeOfDay('Good Morning');
    else if (hour < 17) setTimeOfDay('Good Afternoon');
    else setTimeOfDay('Good Evening');
  }, [currentTime]);

  // Calculate active time based on steps
  const calculateActiveTime = () => {
    const activeMinutes = Math.floor(steps / 100); // Rough estimation
    const hours = Math.floor(activeMinutes / 60);
    const minutes = activeMinutes % 60;
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  // Calculate average pace from daily activity
  const calculateAveragePace = () => {
    if (todayDistance === 0) return '0:00';
    const activeMinutes = Math.floor(steps / 100);
    const pace = activeMinutes / todayDistance;
    const paceMinutes = Math.floor(pace);
    const paceSeconds = Math.floor((pace - paceMinutes) * 60);
    return `${paceMinutes}:${paceSeconds.toString().padStart(2, '0')}`;
  };

  // Get motivational message based on progress
  const getMotivationalMessage = () => {
    const progress = progressPercentage;
    if (progress >= 100) return "🎉 Amazing! You've crushed your goal!";
    if (progress >= 80) return "🔥 You're so close! Push a little more!";
    if (progress >= 50) return "💪 Great progress! Keep it up!";
    if (progress >= 25) return "🚀 Good start! Let's keep moving!";
    return "☀️ A new day, a new opportunity!";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-6 pb-24"
    >
      {/* Header with real-time greeting */}
      <div className="mb-8">
        <motion.h1 
          key={timeOfDay}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-gray-800 mb-2"
        >
          {timeOfDay}! ☀️
        </motion.h1>
        <p className="text-gray-600">{getMotivationalMessage()}</p>
        <p className="text-sm text-gray-500 mt-1">
          {currentTime.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      {/* Main Step Counter */}
      <StepCounter />

      {/* Banner Ad after step counter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <AdBanner className="rounded-xl overflow-hidden" />
      </motion.div>

      {/* Progress Ring */}
      <div className="mb-8">
        <ProgressRing 
          progress={progressPercentage}
          steps={steps}
          goal={dailyGoal}
        />
      </div>

      {/* Enhanced Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 gap-4 mb-6"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-xl p-4 shadow-lg border border-gray-100"
        >
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-5 h-5 text-blue-600" />
            <span className="text-xs text-gray-500">TODAY</span>
          </div>
          <p className="text-lg font-bold text-gray-800">{calculateActiveTime()}</p>
          <p className="text-xs text-gray-600">Active Time</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-xl p-4 shadow-lg border border-gray-100"
        >
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span className="text-xs text-gray-500">PACE</span>
          </div>
          <p className="text-lg font-bold text-gray-800">{calculateAveragePace()}</p>
          <p className="text-xs text-gray-600">Avg Pace</p>
        </motion.div>
      </motion.div>

      {/* Today's Overview with real-time updates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6"
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Live Stats</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2 mx-auto">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <motion.p
              key={steps}
              initial={{ scale: 1.1, color: '#3b82f6' }}
              animate={{ scale: 1, color: '#1f2937' }}
              transition={{ duration: 0.3 }}
              className="text-2xl font-bold"
            >
              {steps.toLocaleString()}
            </motion.p>
            <p className="text-xs text-gray-600">Steps</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2 mx-auto">
              <MapPin className="w-6 h-6 text-green-600" />
            </div>
            <motion.p
              key={todayDistance.toFixed(2)}
              initial={{ scale: 1.1, color: '#10b981' }}
              animate={{ scale: 1, color: '#1f2937' }}
              transition={{ duration: 0.3 }}
              className="text-2xl font-bold"
            >
              {todayDistance.toFixed(1)}
            </motion.p>
            <p className="text-xs text-gray-600">km</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-2 mx-auto">
              <Flame className="w-6 h-6 text-orange-600" />
            </div>
            <motion.p
              key={caloriesBurned}
              initial={{ scale: 1.1, color: '#f97316' }}
              animate={{ scale: 1, color: '#1f2937' }}
              transition={{ duration: 0.3 }}
              className="text-2xl font-bold"
            >
              {caloriesBurned}
            </motion.p>
            <p className="text-xs text-gray-600">cal</p>
          </div>
        </div>
      </motion.div>

      {/* Small Banner Ad between sections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-6"
      >
        <AdBanner 
          className="rounded-xl overflow-hidden h-24" 
          adFormat="banner"
          responsive={false}
        />
      </motion.div>

      {/* Enhanced Motivational Card */}
      <MotivationalCard />

      {/* Goal Progress Indicator */}
      <AnimatePresence>
        {progressPercentage >= 100 && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-xl z-50"
          >
            🎉 Daily goal achieved! Amazing work!
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Dashboard;
