import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface StepContextType {
  steps: number;
  todayDistance: number;
  caloriesBurned: number;
  dailyGoal: number;
  isRunning: boolean;
  isPaused: boolean;
  runningData: RunningData;
  gpsStatus: 'searching' | 'ready' | 'error';
  startRunning: () => void;
  pauseRunning: () => void;
  stopRunning: () => void;
  updateGoal: (goal: number) => void;
  addSteps: (newSteps: number) => void;
  resetDailyStats: () => void;
}

interface RunningData {
  duration: number;
  distance: number;
  pace: number;
  calories: number;
  averagePace: number;
  currentSpeed: number;
  isActive: boolean;
  startTime: number | null;
}

const StepContext = createContext<StepContextType | undefined>(undefined);

export const useSteps = () => {
  const context = useContext(StepContext);
  if (!context) {
    throw new Error('useSteps must be used within a StepProvider');
  }
  return context;
};

interface StepProviderProps {
  children: ReactNode;
}

export const StepProvider: React.FC<StepProviderProps> = ({ children }) => {
  const [steps, setSteps] = useState(2847);
  const [dailyGoal, setDailyGoal] = useState(10000);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [gpsStatus, setGpsStatus] = useState<'searching' | 'ready' | 'error'>('searching');
  const [runningData, setRunningData] = useState<RunningData>({
    duration: 0,
    distance: 0,
    pace: 0,
    calories: 0,
    averagePace: 0,
    currentSpeed: 0,
    isActive: false,
    startTime: null
  });

  // Calculate derived values
  const todayDistance = (steps * 0.762) / 1000; // More realistic step length
  const caloriesBurned = Math.round(steps * 0.045); // More accurate calorie calculation

  // Simulate GPS initialization
  useEffect(() => {
    const gpsTimeout = setTimeout(() => {
      setGpsStatus('ready');
    }, 2000);

    return () => clearTimeout(gpsTimeout);
  }, []);

  // Realistic step counting simulation
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isRunning) {
        // More realistic step addition based on time of day
        const hour = new Date().getHours();
        let baseSteps = 1;
        
        // More active during certain hours
        if (hour >= 7 && hour <= 9) baseSteps = 3; // Morning activity
        if (hour >= 12 && hour <= 14) baseSteps = 2; // Lunch break
        if (hour >= 17 && hour <= 19) baseSteps = 4; // Evening activity
        if (hour >= 21 || hour <= 6) baseSteps = 0; // Sleep time
        
        const randomVariation = Math.random() < 0.7 ? 1 : 0; // 70% chance of steps
        const stepsToAdd = baseSteps + randomVariation;
        
        if (stepsToAdd > 0) {
          setSteps(prev => prev + stepsToAdd);
        }
      }
    }, Math.random() * 8000 + 4000); // Random interval between 4-12 seconds

    return () => clearInterval(interval);
  }, [isRunning]);

  // Enhanced running simulation with realistic physics
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && !isPaused) {
      interval = setInterval(() => {
        setRunningData(prev => {
          const newDuration = prev.duration + 1;
          
          // Realistic running speed variation (3-6 m/s)
          const baseSpeed = 4.2; // 4.2 m/s average running speed
          const speedVariation = (Math.random() - 0.5) * 1.5; // ±0.75 m/s variation
          const currentSpeed = Math.max(2.5, Math.min(6.5, baseSpeed + speedVariation));
          
          // Distance in km
          const distanceIncrement = currentSpeed / 1000; // Convert m/s to km/s
          const newDistance = prev.distance + distanceIncrement;
          
          // Calculate paces
          const instantPace = newDuration > 0 ? 1000 / (currentSpeed * 60) : 0; // min/km
          const averagePace = newDuration > 0 ? (newDuration / 60) / newDistance : 0;
          
          // Realistic calorie calculation (varies by speed and body weight)
          const bodyWeight = 70; // kg
          const caloriesPerKm = bodyWeight * 0.75; // Rough formula
          const calories = Math.round(newDistance * caloriesPerKm);
          
          // Add running steps (approximately 1100-1300 steps per km)
          const stepsPerKm = 1200;
          const runningSteps = Math.floor((newDistance - prev.distance) * stepsPerKm);
          if (runningSteps > 0) {
            setSteps(prevSteps => prevSteps + runningSteps);
          }
          
          return {
            duration: newDuration,
            distance: parseFloat(newDistance.toFixed(3)),
            pace: parseFloat(instantPace.toFixed(2)),
            averagePace: parseFloat(averagePace.toFixed(2)),
            currentSpeed: parseFloat(currentSpeed.toFixed(1)),
            calories,
            isActive: true,
            startTime: prev.startTime || Date.now()
          };
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, isPaused]);

  // Auto-save progress every 30 seconds
  useEffect(() => {
    const saveInterval = setInterval(() => {
      localStorage.setItem('stepData', JSON.stringify({
        steps,
        date: new Date().toDateString(),
        runningData: isRunning ? runningData : null
      }));
    }, 30000);

    return () => clearInterval(saveInterval);
  }, [steps, runningData, isRunning]);

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem('stepData');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      if (parsed.date === new Date().toDateString()) {
        setSteps(parsed.steps || 0);
      }
    }
  }, []);

  const startRunning = () => {
    if (gpsStatus === 'ready') {
      setIsRunning(true);
      setIsPaused(false);
      setRunningData(prev => ({ 
        ...prev, 
        isActive: true,
        startTime: Date.now()
      }));
    }
  };

  const pauseRunning = () => {
    setIsPaused(!isPaused);
  };

  const stopRunning = () => {
    setIsRunning(false);
    setIsPaused(false);
    
    // Save run to history
    const runHistory = JSON.parse(localStorage.getItem('runHistory') || '[]');
    if (runningData.distance > 0.1) { // Only save runs > 100m
      runHistory.unshift({
        ...runningData,
        date: new Date().toISOString(),
        type: 'run'
      });
      localStorage.setItem('runHistory', JSON.stringify(runHistory.slice(0, 50))); // Keep last 50 runs
    }
    
    // Reset running data
    setRunningData({
      duration: 0,
      distance: 0,
      pace: 0,
      calories: 0,
      averagePace: 0,
      currentSpeed: 0,
      isActive: false,
      startTime: null
    });
  };

  const updateGoal = (goal: number) => {
    setDailyGoal(goal);
    localStorage.setItem('dailyGoal', goal.toString());
  };

  const addSteps = (newSteps: number) => {
    setSteps(prev => prev + newSteps);
  };

  const resetDailyStats = () => {
    setSteps(0);
    localStorage.removeItem('stepData');
  };

  return (
    <StepContext.Provider value={{
      steps,
      todayDistance,
      caloriesBurned,
      dailyGoal,
      isRunning,
      isPaused,
      runningData,
      gpsStatus,
      startRunning,
      pauseRunning,
      stopRunning,
      updateGoal,
      addSteps,
      resetDailyStats
    }}>
      {children}
    </StepContext.Provider>
  );
};
