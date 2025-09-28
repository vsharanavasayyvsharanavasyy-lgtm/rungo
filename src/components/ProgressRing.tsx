import React from 'react';
import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

interface ProgressRingProps {
  progress: number;
  steps: number;
  goal: number;
}

const ProgressRing: React.FC<ProgressRingProps> = ({ progress, steps, goal }) => {
  const radius = 80;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Daily Goal</h3>
        <Target className="w-5 h-5 text-gray-600" />
      </div>
      
      <div className="flex items-center justify-center">
        <div className="relative">
          <svg width="200" height="200" className="transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              strokeWidth={strokeWidth}
              stroke="#f3f4f6"
              fill="none"
            />
            {/* Progress circle */}
            <motion.circle
              cx="100"
              cy="100"
              r={radius}
              strokeWidth={strokeWidth}
              stroke="url(#gradient)"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.p
              key={Math.floor(progress)}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="text-3xl font-bold text-gray-800"
            >
              {Math.min(Math.floor(progress), 100)}%
            </motion.p>
            <p className="text-sm text-gray-600">of daily goal</p>
          </div>
        </div>
      </div>
      
      <div className="text-center mt-4">
        <p className="text-sm text-gray-600">
          {steps >= goal ? (
            <span className="text-green-600 font-semibold">🎉 Goal achieved!</span>
          ) : (
            <>{(goal - steps).toLocaleString()} steps to go</>
          )}
        </p>
      </div>
    </motion.div>
  );
};

export default ProgressRing;
