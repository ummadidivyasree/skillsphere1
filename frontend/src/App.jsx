import React from 'react';
import { motion } from 'framer-motion';
import './App.css';

function App() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <motion.h1 
        initial={{ opacity: 0, y: -50 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-blue-600"
      >
        Welcome to SkillSphere 🚀
      </motion.h1>
      <p className="mt-4 text-gray-700">Interactive Learning Platform with animations</p>
    </div>
  );
}

export default App;