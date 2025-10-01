// src/components/common/StatusIndicator.js
import React from 'react';
import { motion } from 'framer-motion';

export default function StatusIndicator({ isConnected }) {
  return (
    <div className="flex items-center px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-700">
      <motion.div 
        className={`w-3 h-3 rounded-full mr-2 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}
        animate={isConnected ? { scale: [1, 1.2, 1] } : {}}
        transition={isConnected ? { repeat: Infinity, duration: 2 } : {}}
      ></motion.div>
      <span className="text-sm font-medium">
        {isConnected ? 'Connected' : 'Disconnected'}
      </span>
    </div>
  );
}