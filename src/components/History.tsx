import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, Award, Clock } from 'lucide-react';
import ReactECharts from 'echarts-for-react';
import { faker } from '@faker-js/faker';
import AdBanner from './AdBanner';

const History: React.FC = () => {
  // Generate mock data for the last 7 days
  const weeklyData = Array.from({ length: 7 }, (_, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    steps: faker.number.int({ min: 5000, max: 12000 }),
    calories: faker.number.int({ min: 200, max: 500 }),
    distance: parseFloat(faker.number.float({ min: 3, max: 8 }).toFixed(1))
  }));

  const chartOption = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e5e7eb',
      borderWidth: 1,
      textStyle: { color: '#374151' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: weeklyData.map(d => d.day),
      axisLine: { lineStyle: { color: '#e5e7eb' } },
      axisTick: { lineStyle: { color: '#e5e7eb' } },
      axisLabel: { color: '#6b7280' }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#6b7280' },
      splitLine: { lineStyle: { color: '#f3f4f6' } }
    },
    series: [
      {
        name: 'Steps',
        type: 'line',
        smooth: true,
        data: weeklyData.map(d => d.steps),
        lineStyle: {
          color: '#3b82f6',
          width: 3
        },
        itemStyle: {
          color: '#3b82f6'
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(59, 130, 246, 0.3)' },
              { offset: 1, color: 'rgba(59, 130, 246, 0.1)' }
            ]
          }
        }
      }
    ]
  };

  const recentActivities = [
    {
      type: 'Run',
      date: 'Today',
      time: '25 mins',
      distance: '3.2 km',
      calories: 245,
      icon: '🏃‍♂️'
    },
    {
      type: 'Walk',
      date: 'Yesterday',
      time: '45 mins',
      distance: '2.8 km',
      calories: 180,
      icon: '🚶‍♂️'
    },
    {
      type: 'Run',
      date: '2 days ago',
      time: '32 mins',
      distance: '4.1 km',
      calories: 312,
      icon: '🏃‍♂️'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-6 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Activity History 📊</h1>
        <p className="text-gray-600">Track your progress over time</p>
      </div>

      {/* Weekly Stats */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Weekly Overview</h3>
          <Calendar className="w-5 h-5 text-gray-600" />
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">
              {weeklyData.reduce((sum, day) => sum + day.steps, 0).toLocaleString()}
            </p>
            <p className="text-xs text-gray-600">Total Steps</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {weeklyData.reduce((sum, day) => sum + day.distance, 0).toFixed(1)} km
            </p>
            <p className="text-xs text-gray-600">Distance</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-600">
              {weeklyData.reduce((sum, day) => sum + day.calories, 0)}
            </p>
            <p className="text-xs text-gray-600">Calories</p>
          </div>
        </div>

        <ReactECharts option={chartOption} style={{ height: '200px' }} />
      </motion.div>

      {/* Ad between major sections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mb-6"
      >
        <AdBanner className="rounded-xl overflow-hidden" />
      </motion.div>

      {/* Recent Activities */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Recent Activities</h3>
          <TrendingUp className="w-5 h-5 text-gray-600" />
        </div>

        <div className="space-y-4">
          {recentActivities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
            >
              <div className="flex items-center">
                <span className="text-2xl mr-3">{activity.icon}</span>
                <div>
                  <p className="font-semibold text-gray-800">{activity.type}</p>
                  <p className="text-sm text-gray-600">{activity.date}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center text-sm text-gray-600 mb-1">
                  <Clock className="w-4 h-4 mr-1" />
                  {activity.time}
                </div>
                <p className="text-sm font-medium text-gray-800">
                  {activity.distance} • {activity.calories} cal
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white"
      >
        <div className="flex items-center mb-4">
          <Award className="w-6 h-6 mr-3" />
          <h3 className="text-lg font-semibold">This Week's Achievements</h3>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span>🏆 Completed daily goal 5 times</span>
            <span className="bg-white/20 px-2 py-1 rounded-full text-xs">+50 XP</span>
          </div>
          <div className="flex items-center justify-between">
            <span>🔥 3-day streak</span>
            <span className="bg-white/20 px-2 py-1 rounded-full text-xs">+30 XP</span>
          </div>
          <div className="flex items-center justify-between">
            <span>⚡ Personal best pace</span>
            <span className="bg-white/20 px-2 py-1 rounded-full text-xs">+25 XP</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default History;
