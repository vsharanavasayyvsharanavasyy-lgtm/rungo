import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Square, MapPin, Clock, Zap, Flame, Wifi, WifiOff } from 'lucide-react';
import { useSteps } from '../context/StepContext';
import AdBanner from './AdBanner';

const RunningTracker: React.FC = () => {
  const { 
    isRunning, 
    isPaused, 
    runningData, 
    gpsStatus, 
    startRunning, 
    pauseRunning, 
    stopRunning 
  } = useSteps();
  
  const [motivationalMessage, setMotivationalMessage] = useState('');
  const [lastDistance, setLastDistance] = useState(0);

  // Update motivational messages based on progress
  useEffect(() => {
    const messages = [
      "You're doing great! Keep it up! 💪",
      "Every step counts! 🚀",
      "Feel the rhythm, find your flow! 🎵",
      "You're stronger than you think! 💯",
      "Push through, you've got this! 🔥",
      "Your future self will thank you! ⭐",
      "Mind over matter! 🧠",
      "One step closer to your goal! 🎯"
    ];

    if (isRunning && !isPaused) {
      const interval = setInterval(() => {
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        setMotivationalMessage(randomMessage);
      }, 30000); // Change message every 30 seconds

      return () => clearInterval(interval);
    }
  }, [isRunning, isPaused]);

  // Track distance milestones
  useEffect(() => {
    if (runningData.distance > lastDistance + 1) { // Every 1km
      setLastDistance(runningData.distance);
      if (isRunning) {
        setMotivationalMessage(`🎉 ${Math.floor(runningData.distance)}km completed! Awesome! 🎉`);
      }
    }
  }, [runningData.distance, lastDistance, isRunning]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatPace = (pace: number) => {
    if (pace === 0 || !isFinite(pace)) return '0:00';
    const minutes = Math.floor(pace);
    const seconds = Math.floor((pace - minutes) * 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const getSpeedText = (speed: number) => {
    if (speed < 1) return 'Walking';
    if (speed < 2.5) return 'Jogging';
    if (speed < 4) return 'Running';
    return 'Fast Run';
  };

  const getGPSIcon = () => {
    switch (gpsStatus) {
      case 'searching':
        return <WifiOff className="w-4 h-4 animate-pulse" />;
      case 'ready':
        return <Wifi className="w-4 h-4" />;
      default:
        return <WifiOff className="w-4 h-4" />;
    }
  };

  const getGPSColor = () => {
    switch (gpsStatus) {
      case 'searching':
        return 'bg-yellow-50 border-yellow-200 text-yellow-700';
      case 'ready':
        return 'bg-green-50 border-green-200 text-green-700';
      default:
        return 'bg-red-50 border-red-200 text-red-700';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-6 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Running Tracker 🏃‍♂️</h1>
        <p className="text-gray-600">
          {isRunning 
            ? isPaused 
              ? 'Run paused - tap play to continue' 
              : 'Run in progress...' 
            : 'Ready to start your run?'
          }
        </p>
      </div>

      {/* GPS Status */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`border rounded-xl p-4 mb-6 ${getGPSColor()}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {getGPSIcon()}
            <span className="font-medium ml-2">
              {gpsStatus === 'searching' && 'Searching for GPS...'}
              {gpsStatus === 'ready' && 'GPS Ready'}
              {gpsStatus === 'error' && 'GPS Error'}
            </span>
          </div>
          {isRunning && runningData.currentSpeed > 0 && (
            <span className="text-sm font-medium">
              {getSpeedText(runningData.currentSpeed)}
            </span>
          )}
        </div>
      </motion.div>

      {/* Pause Indicator - Non-blocking */}
      <AnimatePresence>
        {isRunning && isPaused && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6"
          >
            <div className="flex items-center justify-center">
              <Pause className="w-5 h-5 text-yellow-600 mr-2" />
              <span className="text-yellow-800 font-medium">Run Paused</span>
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse ml-2"></div>
            </div>
            <p className="text-center text-sm text-yellow-700 mt-2">
              Tap the play button below to continue your run
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Running Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 ${
            isPaused ? 'opacity-75' : ''
          }`}
        >
          <div className="flex items-center mb-3">
            <Clock className="w-5 h-5 text-blue-600 mr-2" />
            <span className="text-sm text-gray-600">Duration</span>
          </div>
          <motion.p
            key={runningData.duration}
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            className="text-2xl font-bold text-gray-800"
          >
            {formatTime(runningData.duration)}
          </motion.p>
          {isRunning && !isPaused && (
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mt-2"></div>
          )}
          {isPaused && (
            <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
          )}
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 ${
            isPaused ? 'opacity-75' : ''
          }`}
        >
          <div className="flex items-center mb-3">
            <MapPin className="w-5 h-5 text-green-600 mr-2" />
            <span className="text-sm text-gray-600">Distance</span>
          </div>
          <motion.p
            key={runningData.distance}
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            className="text-2xl font-bold text-gray-800"
          >
            {runningData.distance.toFixed(2)} km
          </motion.p>
          <p className="text-xs text-gray-500 mt-1">
            {(runningData.distance * 1000).toFixed(0)}m
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 ${
            isPaused ? 'opacity-75' : ''
          }`}
        >
          <div className="flex items-center mb-3">
            <Zap className="w-5 h-5 text-purple-600 mr-2" />
            <span className="text-sm text-gray-600">Current Pace</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">
            {formatPace(runningData.pace)}/km
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Avg: {formatPace(runningData.averagePace)}/km
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 ${
            isPaused ? 'opacity-75' : ''
          }`}
        >
          <div className="flex items-center mb-3">
            <Flame className="w-5 h-5 text-orange-600 mr-2" />
            <span className="text-sm text-gray-600">Calories</span>
          </div>
          <motion.p
            key={runningData.calories}
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            className="text-2xl font-bold text-gray-800"
          >
            {runningData.calories}
          </motion.p>
          <p className="text-xs text-gray-500 mt-1">
            {runningData.distance > 0 ? Math.round(runningData.calories / runningData.distance) : 0} cal/km
          </p>
        </motion.div>
      </div>

      {/* Ad before controls for non-intrusiveness */}
      {!isRunning && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mb-6"
        >
          <AdBanner 
            className="rounded-xl overflow-hidden h-20" 
            adFormat="banner"
            responsive={false}
          />
        </motion.div>
      )}

      {/* Enhanced Control Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center space-x-4 mb-8"
      >
        {!isRunning ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startRunning}
            disabled={gpsStatus !== 'ready'}
            className={`${
              gpsStatus === 'ready' 
                ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700' 
                : 'bg-gray-400 cursor-not-allowed'
            } text-white rounded-full p-6 shadow-xl flex items-center justify-center transition-all`}
          >
            <Play className="w-8 h-8 ml-1" />
          </motion.button>
        ) : (
          <>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={pauseRunning}
              className={`${
                isPaused 
                  ? 'bg-green-500 hover:bg-green-600 ring-4 ring-green-200' 
                  : 'bg-yellow-500 hover:bg-yellow-600'
              } text-white rounded-full p-4 shadow-xl transition-all`}
            >
              {isPaused ? <Play className="w-6 h-6" /> : <Pause className="w-6 h-6" />}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={stopRunning}
              className="bg-red-500 hover:bg-red-600 text-white rounded-full p-4 shadow-xl transition-all"
            >
              <Square className="w-6 h-6" />
            </motion.button>
          </>
        )}
      </motion.div>

      {/* Real-time Motivation - Only when running and not paused */}
      <AnimatePresence mode="wait">
        {isRunning && !isPaused && motivationalMessage && (
          <motion.div
            key={motivationalMessage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white text-center"
          >
            <p className="text-lg font-semibold mb-2">{motivationalMessage}</p>
            <div className="flex justify-center space-x-4 text-sm text-blue-100">
              <span>Speed: {runningData.currentSpeed.toFixed(1)} m/s</span>
              <span>•</span>
              <span>Pace: {formatPace(runningData.pace)}/km</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Paused Motivation Message */}
      <AnimatePresence>
        {isRunning && isPaused && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white text-center"
          >
            <p className="text-lg font-semibold mb-2">Take a breather! 😌</p>
            <div className="flex justify-center space-x-4 text-sm text-yellow-100">
              <span>Duration: {formatTime(runningData.duration)}</span>
              <span>•</span>
              <span>Distance: {runningData.distance.toFixed(2)} km</span>
            </div>
            <p className="text-sm text-yellow-100 mt-2">
              When you're ready, hit play to continue your amazing run!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default RunningTracker;
