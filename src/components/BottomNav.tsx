import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Play, BarChart3, Target } from 'lucide-react';

const BottomNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/run', icon: Play, label: 'Run' },
    { path: '/history', icon: BarChart3, label: 'History' },
    { path: '/goals', icon: Target, label: 'Goals' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200 px-6 py-2">
      <div className="flex items-center justify-around">
        {navItems.map((item) => (
          <motion.button
            key={item.path}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center py-2 px-4 rounded-xl transition-colors ${
              isActive(item.path)
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <item.icon className={`w-6 h-6 mb-1 ${isActive(item.path) ? 'text-blue-600' : ''}`} />
            <span className={`text-xs font-medium ${isActive(item.path) ? 'text-blue-600' : ''}`}>
              {item.label}
            </span>
            {isActive(item.path) && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default BottomNav;
