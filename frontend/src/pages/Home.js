import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold mb-6">
          Sign Language Glove Project
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
          Translate sign language gestures into text and speech using our smart glove technology
        </p>
        
        {user ? (
          <Link to="/prediction" className="btn btn-primary text-lg px-8 py-4">
            Start Prediction
          </Link>
        ) : (
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/login" className="btn btn-secondary text-lg px-8 py-4">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary text-lg px-8 py-4">
              Create Account
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}