import React from 'react';
import { useRouteError } from 'react-router';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

const ErrorElement = () => {
  const error = useRouteError();

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center bg-[#1a1a2e] text-white px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <AlertTriangle size={60} className="text-yellow-400 mb-4 animate-bounce" />
      <h1 className="text-5xl font-bold mb-4">Oops! Something went wrong.</h1>
      <p className="text-lg mb-2">{error.statusText || error.message}</p>
      <p className="mb-6 text-gray-400">
        The page you’re looking for might be removed or temporarily unavailable.
      </p>
      <Link to="/" className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-lg text-white font-semibold">
        🔙 Go Back Home
      </Link>
    </motion.div>
  );
};

export default ErrorElement;
