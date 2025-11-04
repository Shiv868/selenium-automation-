import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, AlertCircle } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="bg-red-50 rounded-full p-6 mb-6"
      >
        <AlertCircle className="h-16 w-16 text-red-500" />
      </motion.div>
      
      <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">
        404 - Page Not Found
      </h1>
      
      <p className="text-lg text-gray-600 mb-8 text-center max-w-md">
        The page you are looking for doesn't exist or has been moved.
      </p>
      
      <Link 
        to="/" 
        className="btn btn-primary"
      >
        <Home className="h-4 w-4" />
        Go to Home
      </Link>
    </div>
  );
};

export default NotFound;