'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="relative z-50 bg-black bg-opacity-70 backdrop-blur-sm border-b border-cyan-400/20 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400 hover:from-pink-400 hover:to-cyan-400 transition-all duration-300">
          FUNKZILLA
        </Link>
        
        <div className="flex space-x-8">
          <Link 
            href="/" 
            className="text-white hover:text-cyan-400 transition-colors duration-300 font-medium"
          >
            Home
          </Link>
          <Link 
            href="/mood" 
            className="text-white hover:text-pink-400 transition-colors duration-300 font-medium"
          >
            Mood Chat
          </Link>
        </div>
      </div>
    </nav>
  );
}
