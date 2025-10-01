// src/components/prediction/PredictionDisplay.js
import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

export default function PredictionDisplay({ 
  prediction, 
  loading, 
  onPredict, 
  onClear, 
  isConnected 
}) {
  return (
    <div className="text-center">
      <div className="mb-8">
        <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          Recognized Gesture
        </div>
        <motion.div 
          className="relative"
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-5xl font-bold min-h-[80px] flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6">
            {prediction ? (
              <motion.span 
                className="text-gradient"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {prediction}
              </motion.span>
            ) : (
              <span className="text-gray-400 dark:text-gray-500">Ready</span>
            )}
          </div>
          {prediction && (
            <motion.div 
              className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 to-indigo-600/10 -z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            ></motion.div>
          )}
        </motion.div>
      </div>
      
      <div className="mb-8">
        <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          Text Translation
        </div>
        <div className="text-3xl min-h-[60px] flex items-center justify-center bg-white dark:bg-gray-700/50 rounded-2xl p-4 shadow-sm">
          {prediction || (
            <span className="text-gray-400 dark:text-gray-500">
              Waiting for gesture...
            </span>
          )}
        </div>
      </div>
      
      <div className="flex justify-center space-x-4">
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            onClick={onPredict}
            disabled={!isConnected || loading}
            className={`btn-primary ${loading ? 'opacity-75' : ''}`}
          >
            {loading ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </span>
            ) : 'Predict Gesture'}
          </Button>
        </motion.div>
        
        {prediction && (
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              onClick={onClear} 
              className="btn-secondary"
            >
              Clear
            </Button>
          </motion.div>
        )}
      </div>
      
      {!isConnected && (
        <motion.div 
          className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-yellow-700 dark:text-yellow-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Backend is not connected. Running in demo mode.
        </motion.div>
      )}
    </div>
  );
}