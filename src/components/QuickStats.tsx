import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Zap, TrendingUp } from 'lucide-react';

const QuickStats: React.FC = () => {
  const stats = [
    {
      icon: Clock,
      label: 'Active Time',
      value: '2h 15m',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: MapPin,
      label: 'Distance',
      value: '5.5 km',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Zap,
      label: 'Avg Pace',
      value: '6:45/km',
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      icon: TrendingUp,
      label: 'This Week',
      value: '+12%',
      color: 'bg-purple-100 text-purple-600'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="grid grid-cols-2 gap-4 mb-6"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 + index * 0.1 }}
          className="bg-white rounded-xl p-4 shadow-lg border border-gray-100"
        >
          <div className={`w-10 h-10 rounded-full ${stat.color} flex items-center justify-center mb-3`}>
            <stat.icon className="w-5 h-5" />
          </div>
          <p className="text-lg font-bold text-gray-800">{stat.value}</p>
          <p className="text-xs text-gray-600">{stat.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default QuickStats;
