import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, ChevronRight } from 'lucide-react';

const MotivationalCard: React.FC = () => {
  const motivationalMessages = [
    "You're on fire! 🔥 Keep up the great work!",
    "Every step counts towards your goal! 💪",
    "You're 73% to your daily goal - almost there! 🎯",
    "Your consistency is impressive! 🌟"
  ];

  const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-xl"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className="bg-white/20 rounded-full p-2 mr-3">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold">Daily Achievement</h3>
            <p className="text-sm text-orange-100">Level 5 Stepper</p>
          </div>
        </div>
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className="w-4 h-4 fill-current text-yellow-200" />
          ))}
        </div>
      </div>
      
      <p className="text-sm mb-4 text-orange-100">
        {randomMessage}
      </p>
      
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">View Achievements</span>
        <ChevronRight className="w-4 h-4" />
      </div>
    </motion.div>
  );
};

export default MotivationalCard;
