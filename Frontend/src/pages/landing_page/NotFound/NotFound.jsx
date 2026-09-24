import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F8F9FF] flex flex-col items-center justify-center px-4 font-inter">
      <div className="text-center">
        <h1 className="text-[120px] font-bold text-[#012C95] leading-none mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Oops! Page not found</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        
        <Link 
          to="/"
          className="inline-flex items-center gap-2 bg-[#012C95] hover:bg-[#002070] text-white px-8 py-3 rounded-full font-medium transition-colors"
        >
          <Home size={20} />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
