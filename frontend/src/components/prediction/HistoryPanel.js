// src/components/prediction/HistoryPanel.js
import React from 'react';
import { motion } from 'framer-motion';

export default function HistoryPanel({ history, darkMode }) {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="card p-6 h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Gesture History
        </h2>
        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse-slow"></div>
      </div>
      
      {history.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-400 dark:text-gray-500 mb-2">
            No gestures recognized yet
          </div>
          <div className="text-sm text-gray-400 dark:text-gray-500">
            Make a gesture to see it here
          </div>
        </div>
      ) : (
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
          {history.map((item, index) => (
            <motion.div
              key={index}
              className={`p-4 rounded-lg flex justify-between items-center ${
                darkMode ? 'bg-gray-700' : 'bg-gray-100'
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="font-medium text-gray-900 dark:text-white">
                {item.gesture}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {formatTime(item.timestamp)}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}