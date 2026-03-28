import React from 'react';
import Button from '../common/Button';

const HeroSection = () => {
  return (
    <div className="relative bg-gradient-to-r from-primary-600 to-accent-500 rounded-3xl overflow-hidden shadow-2xl mb-16">
      {/* Animated Blobs */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>
      <div className="relative px-6 py-16 md:py-20 md:px-12 text-white">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 leading-tight">
            Welcome back,{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-200">
              Admin
            </span>
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-8">
            Manage your institution's academic structure, faculty, and staff from one central dashboard.
          </p>
          <Button variant="outline" className="border-white text-white hover:bg-white/10 transition-all">
            View Help Guide →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;