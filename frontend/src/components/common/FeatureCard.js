// src/components/common/FeatureCard.js
import React from 'react';
import ScrollAnimation from './ScrollAnimation';

const FeatureCard = ({ icon, title, description, delay = 0 }) => {
  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, delay }
    }
  };

  return (
    <ScrollAnimation variants={variants} className="h-full">
      <div className="card p-8 h-full flex flex-col">
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 mb-6">
          {icon}
        </div>
        <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 flex-grow">
          {description}
        </p>
      </div>
    </ScrollAnimation>
  );
};

export default FeatureCard;