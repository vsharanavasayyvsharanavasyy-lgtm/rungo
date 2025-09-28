import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Footprints, TrendingUp, Zap } from 'lucide-react';
import { useSteps } from '../context/StepContext';

const StepCounter: React.FC = () => {
  const { steps, dailyGoal } = useSteps();
  const [previousSteps, setPreviousSteps] = useState(steps);
  const [stepIncrement, setStepIncrement] = useState(0);
  const [showIncrement, setShowIncrement] = useState(false);

  // Animate step increments
  useEffect(() => {
    if (steps > previousSteps) {
      const increment = steps - previousSteps;
      setStepIncrement(increment);
      setShowIncrement(true);
      setPreviousSteps(steps);

      const timer = setTimeout(() => {
        setShowIncrement(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [steps, previousSteps]);

  // Calculate progress percentage
  const progressPercentage = Math.min((steps / dailyGoal) * 100, 100);

  // Get motivational badge based on progress
  const getProgressBadge = () => {
    if (progressPercentage >= 100) return { emoji: '🏆', text: 'CHAMPION!' };
    if (progressPercentage >= 80) return { emoji: '🔥', text: 'ON FIRE!' };
    if (progressPercentage >= 60) return { emoji: '💪', text: 'STRONG!' };
    if (progressPercentage >= 40) return { emoji: '🚀', text: 'RISING!' };
    if (progressPercentage >= 20) return { emoji: '✨', text: 'GETTING STARTED!' };
    return { emoji: '🌱', text: 'EVERY STEP COUNTS!' };
  };

  const badge = getProgressBadge();

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="relative bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 text-white mb-8 shadow-xl overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 right-4 w-20 h-20 border border-white rounded-full"></div>
        <div className="absolute bottom-4 left-4 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-white rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* Step Increment Animation */}
      <AnimatePresence>
        {showIncrement && (
          <motion.div
            initial={{ opacity: 0, y: 0, scale: 1 }}
            animate={{ opacity: 1, y: -30, scale: 1.2 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            className="absolute top-4 right-4 bg-green-400 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center"
          >
            +{stepIncrement} <TrendingUp className="w-4 h-4 ml-1" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center mb-2">
              <p className="text-blue-100 text-sm font-medium mr-2">TODAY'S STEPS</p>
              <motion.span
                key={badge.text}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-white/20 px-2 py-1 rounded-full text-xs font-bold flex items-center"
              >
                {badge.emoji} {badge.text}
              </motion.span>
            </div>
            <motion.div
              key={steps}
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="flex items-baseline"
            >
              <span className="text-4xl font-bold mr-2">
                {steps.toLocaleString()}
              </span>
              <span className="text-lg text-blue-200">
                / {dailyGoal.toLocaleString()}
              </span>
            </motion.div>
          </div>
          <div className="bg-white/20 rounded-full p-4">
            <Footprints className="w-8 h-8" />
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="w-full bg-white/20 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-gradient-to-r from-yellow-300 to-green-300 h-2 rounded-full relative"
            >
              {progressPercentage > 10 && (
                <div className="absolute right-0 top-0 h-2 w-2 bg-white rounded-full transform translate-x-1"></div>
              )}
            </motion.div>
          </div>
          <div className="flex justify-between text-xs text-blue-100 mt-1">
            <span>0</span>
            <span className="font-medium">{progressPercentage.toFixed(0)}%</span>
            <span>{dailyGoal.toLocaleString()}</span>
          </div>
        </div>
        
        {/* Bottom Info */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-blue-100 flex items-center">
            <Zap className="w-4 h-4 mr-1" />
            {steps > 0 ? `+${Math.floor(Math.random() * 50) + 10} from yesterday` : 'Start your journey!'}
          </span>
          <span className="bg-white/20 px-3 py-1 rounded-full font-medium">
            {dailyGoal - steps > 0 ? `${(dailyGoal - steps).toLocaleString()} to go!` : 'Goal achieved! 🎉'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default StepCounter;
