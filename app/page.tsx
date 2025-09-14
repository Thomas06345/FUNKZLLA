'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import AudioPlayer from '../components/AudioPlayer';
import Link from 'next/link';
import Orb from '../components/Orb';
import MusicChatbot from '../components/MusicChatbot';

export default function Home() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-purple-900 via-black to-cyan-900 min-h-screen flex items-center justify-center overflow-hidden">
        {/* Orb Background */}
        <div className="absolute inset-0 w-full h-full">
          <Orb
            hoverIntensity={0.5}
            rotateOnHover={true}
            hue={0}
            forceHoverState={false}
          />
        </div>
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400 animate-pulse">
            FUNKZILLA
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 font-light">
            Music for Every Mood
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Discover the perfect soundtrack for your emotions. From jazz to rock, 
            we&apos;ve got the vibes you need to match your mood.
          </p>
          <Link 
            href="/mood"
            className="inline-block bg-gradient-to-r from-cyan-400 to-pink-400 text-black px-8 py-4 rounded-full text-xl font-bold hover:from-pink-400 hover:to-cyan-400 transition-all duration-300 shadow-lg hover:shadow-cyan-400/50 transform hover:scale-105"
          >
            Enter the Record Store
          </Link>
        </div>
       
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-20 h-20 border-2 border-cyan-400/30 rounded-full animate-spin"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 border-2 border-pink-400/30 rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border-2 border-purple-400/30 rounded-full animate-bounce"></div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">
            What People Are Saying
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-gradient-to-br from-cyan-900/20 to-pink-900/20 p-6 rounded-xl border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300">
              <div className="text-cyan-400 text-4xl mb-4">&quot;</div>
              <p className="text-gray-300 mb-4 italic">
                &quot;FUNKZILLA found me the perfect jazz playlist for my late-night coding sessions. 
                The mood detection is spot on!&quot;
              </p>
              <div className="text-pink-400 font-semibold">- Sarah M., Developer</div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-gradient-to-br from-pink-900/20 to-purple-900/20 p-6 rounded-xl border border-pink-400/20 hover:border-pink-400/40 transition-all duration-300">
              <div className="text-pink-400 text-4xl mb-4">&quot;</div>
              <p className="text-gray-300 mb-4 italic">
                &quot;I never knew I needed funky disco music for my morning workouts until FUNKZILLA 
                suggested it. Game changer!&quot;
              </p>
              <div className="text-purple-400 font-semibold">- Mike R., Fitness Enthusiast</div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-gradient-to-br from-purple-900/20 to-cyan-900/20 p-6 rounded-xl border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300">
              <div className="text-purple-400 text-4xl mb-4">&quot;</div>
              <p className="text-gray-300 mb-4 italic">
                &quot;The record store vibe is incredible! I feel like I&apos;m discovering music 
                in a vintage vinyl shop every time I visit.&quot;
              </p>
              <div className="text-cyan-400 font-semibold">- Emma L., Music Lover</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-cyan-400/20 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 FUNKZILLA. All rights reserved. Made with ❤️ for music lovers.</p>
        </div>
      </footer>

      <AudioPlayer />
      
      {/* Music Chatbot */}
      <MusicChatbot 
        isOpen={isChatbotOpen} 
        onToggle={() => setIsChatbotOpen(!isChatbotOpen)} 
      />
    </div>
  );
}
