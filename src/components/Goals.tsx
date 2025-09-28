import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Plus, Edit3, CheckCircle, Trophy } from 'lucide-react';

interface Goal {
  id: number;
  title: string;
  current: number;
  target: number;
  unit: string;
  deadline: string;
  completed: boolean;
  category: 'daily' | 'weekly' | 'monthly';
}

const Goals: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: 1,
      title: 'Daily Steps',
      current: 7342,
      target: 10000,
      unit: 'steps',
      deadline: 'Daily',
      completed: false,
      category: 'daily'
    },
    {
      id: 2,
      title: 'Weekly Distance',
      current: 18.5,
      target: 25,
      unit: 'km',
      deadline: 'This Week',
      completed: false,
      category: 'weekly'
    },
    {
      id: 3,
      title: 'Monthly Runs',
      current: 12,
      target: 15,
      unit: 'runs',
      deadline: 'This Month',
      completed: false,
      category: 'monthly'
    },
    {
      id: 4,
      title: 'Calories Burned',
      current: 2400,
      target: 2000,
      unit: 'cal',
      deadline: 'Today',
      completed: true,
      category: 'daily'
    }
  ]);

  const [showAddGoal, setShowAddGoal] = useState(false);

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'daily': return 'from-blue-500 to-blue-600';
      case 'weekly': return 'from-green-500 to-green-600';
      case 'monthly': return 'from-purple-500 to-purple-600';
      default: return 'from-gray-500 to-gray-600';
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
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Goals & Targets 🎯</h1>
          <p className="text-gray-600">Set and achieve your fitness goals</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddGoal(true)}
          className="bg-blue-500 text-white rounded-full p-3 shadow-lg"
        >
          <Plus className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Goals Summary */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6"
      >
        <div className="flex items-center mb-4">
          <Trophy className="w-6 h-6 text-yellow-500 mr-3" />
          <h3 className="text-lg font-semibold text-gray-800">Progress Overview</h3>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{goals.filter(g => g.completed).length}</p>
            <p className="text-xs text-gray-600">Completed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">{goals.filter(g => !g.completed).length}</p>
            <p className="text-xs text-gray-600">In Progress</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {Math.round(goals.reduce((sum, goal) => sum + getProgressPercentage(goal.current, goal.target), 0) / goals.length)}%
            </p>
            <p className="text-xs text-gray-600">Avg Progress</p>
          </div>
        </div>
      </motion.div>

      {/* Goals List */}
      <div className="space-y-4">
        {goals.map((goal, index) => (
          <motion.div
            key={goal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                {goal.completed ? (
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3" />
                ) : (
                  <Target className="w-6 h-6 text-gray-400 mr-3" />
                )}
                <div>
                  <h3 className="font-semibold text-gray-800">{goal.title}</h3>
                  <p className="text-sm text-gray-600">{goal.deadline}</p>
                </div>
              </div>
              <div className="flex items-center">
                <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${getCategoryColor(goal.category)}`}>
                  {goal.category.charAt(0).toUpperCase() + goal.category.slice(1)}
                </span>
                <button className="ml-2 p-1 text-gray-400 hover:text-gray-600">
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">
                  {goal.current.toLocaleString()} / {goal.target.toLocaleString()} {goal.unit}
                </span>
                <span className="text-sm font-medium text-gray-800">
                  {getProgressPercentage(goal.current, goal.target).toFixed(0)}%
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${getProgressPercentage(goal.current, goal.target)}%` }}
                  transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                  className={`h-3 rounded-full bg-gradient-to-r ${getCategoryColor(goal.category)}`}
                />
              </div>
            </div>

            {goal.completed && (
              <div className="flex items-center text-green-600 text-sm">
                <CheckCircle className="w-4 h-4 mr-2" />
                Goal achieved! Well done! 🎉
              </div>
            )}

            {!goal.completed && goal.current / goal.target > 0.8 && (
              <div className="flex items-center text-orange-600 text-sm">
                <Target className="w-4 h-4 mr-2" />
                Almost there! Keep pushing! 💪
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Add Goal Modal (simplified) */}
      {showAddGoal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6"
          onClick={() => setShowAddGoal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New Goal</h3>
            <p className="text-gray-600 mb-6">Goal creation feature coming soon! 🚀</p>
            <button
              onClick={() => setShowAddGoal(false)}
              className="w-full bg-blue-500 text-white rounded-xl py-3 font-medium"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Goals;
