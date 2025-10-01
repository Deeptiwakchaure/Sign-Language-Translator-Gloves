import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { speak } from '../services/speechService';

export default function Prediction() {
  const [prediction, setPrediction] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    checkConnection();
    fetchHistory();
    const interval = setInterval(checkConnection, 5000);
    return () => clearInterval(interval);
  }, []);

  const checkConnection = async () => {
    try {
      await api.predictGesture();
      setIsConnected(true);
    } catch (error) {
      setIsConnected(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await api.getHistory();
      setHistory(response.data);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    }
  };

  const handlePredict = async () => {
    if (!isConnected) return;
    
    setLoading(true);
    try {
      const response = await api.predictGesture();
      const gesture = response.data.gesture;
      setPrediction(gesture);
      speak(gesture);
      
      await api.saveGesture(gesture);
      setHistory(prev => [
        { gesture, timestamp: new Date().toISOString() },
        ...prev
      ]);
    } catch (error) {
      console.error('Prediction failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setPrediction('');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Gesture Prediction</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card p-8">
              <div className="mb-8">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  Recognized Gesture
                </div>
                <div className="text-5xl font-bold min-h-[80px] flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-xl p-6">
                  {prediction || 'Ready'}
                </div>
              </div>
              
              <div className="mb-8">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  Text Translation
                </div>
                <div className="text-3xl min-h-[60px] flex items-center justify-center bg-white dark:bg-gray-800 rounded-xl p-4">
                  {prediction || 'Waiting for gesture...'}
                </div>
              </div>
              
              <div className="flex justify-center space-x-4">
                <button
                  onClick={handlePredict}
                  disabled={!isConnected || loading}
                  className="btn btn-primary"
                >
                  {loading ? 'Processing...' : 'Predict Gesture'}
                </button>
                
                {prediction && (
                  <button onClick={handleClear} className="btn btn-secondary">
                    Clear
                  </button>
                )}
              </div>
              
              {!isConnected && (
                <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-yellow-700 dark:text-yellow-300">
                  Backend is not connected. Running in demo mode.
                </div>
              )}
            </div>
          </div>
          
          <div>
            <div className="card p-6">
              <h2 className="text-xl font-bold mb-6">Gesture History</h2>
              
              {history.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                  No gestures recognized yet
                </p>
              ) : (
                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {history.map((item, index) => (
                    <div key={index} className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700">
                      <div className="font-medium">{item.gesture}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(item.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}