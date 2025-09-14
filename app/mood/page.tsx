'use client';

import { useState } from 'react';
import Image from 'next/image';
import Navbar from '../../components/Navbar';
import AudioPlayer from '../../components/AudioPlayer';
import Orb from '../../components/Orb';
import MusicChatbot from '../../components/MusicChatbot';

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  year: string;
  genre: string;
  mood: string;
  cover_image: string;
  duration: string;
  description: string;
  youtube_url?: string;
}

export default function MoodPage() {
  const [mood, setMood] = useState('');
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const searchMusic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;

    setLoading(true);
    setError('');
    setTracks([]);

    try {
      // Search for tracks using our API route
      const response = await fetch(`/api/music/search?mood=${encodeURIComponent(mood)}`);
      const data = await response.json();
      
      if (data.tracks && data.tracks.length > 0) {
        setTracks(data.tracks);
      } else {
        setError('No music found for that mood. Try a different search term!');
      }
    } catch (err) {
      setError('Failed to search for music. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black relative">
      <Navbar />
      
      {/* Main content area with Orb background */}
      <div className="relative">
        {/* Orb Background */}
        <div className="absolute inset-0 w-full h-full">
          <Orb
            hoverIntensity={0.5}
            rotateOnHover={true}
            hue={0}
            forceHoverState={false}
          />
        </div>
        
        <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400">
            Mood Chat
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Tell us how you&apos;re feeling and we&apos;ll find the perfect music for you
          </p>
        </div>

        {/* Chat Input */}
        <div className="max-w-2xl mx-auto mb-12">
          <form onSubmit={searchMusic} className="flex gap-4">
            <input
              type="text"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="How are you feeling? (e.g., happy, sad, energetic, relaxed...)"
              className="flex-1 px-6 py-4 bg-gray-900 border border-cyan-400/30 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
            />
            <button
              type="submit"
              disabled={loading || !mood.trim()}
              className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-pink-400 text-black font-bold rounded-full hover:from-pink-400 hover:to-cyan-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-cyan-400/50"
            >
              {loading ? 'Searching...' : 'Find Music'}
            </button>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8 p-4 bg-red-900/20 border border-red-400/30 rounded-lg text-red-300 text-center">
            {error}
          </div>
        )}

        {/* Results */}
        {tracks.length > 0 && (
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-400">
              Here&apos;s Your Mood Music
            </h2>
            
            {/* Carousel Container */}
            <div className="relative">
              <div className="overflow-x-auto scrollbar-hide">
                <div className="flex gap-6 pb-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  {tracks.map((track) => (
                    <div
                      key={track.id}
                      className="flex-shrink-0 w-80 bg-gradient-to-br from-gray-900/50 to-black/50 rounded-xl border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300 overflow-hidden group"
                    >
                      {/* Album Cover */}
                      <div className="relative">
                        <div className="w-full h-48 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                          {track.cover_image && track.cover_image !== '/placeholder-album.jpg' ? (
                            <Image
                              src={track.cover_image}
                              alt={track.title}
                              width={320}
                              height={192}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                e.currentTarget.nextElementSibling?.classList.remove('hidden');
                              }}
                            />
                          ) : null}
                          <div className={`text-center text-white ${track.cover_image && track.cover_image !== '/placeholder-album.jpg' ? 'hidden' : ''}`}>
                            <div className="text-4xl mb-2">🎵</div>
                            <div className="text-sm font-medium">{track.genre}</div>
                            <div className="text-xs opacity-75">{track.year}</div>
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      
                      {/* Track Info */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-cyan-400 transition-colors duration-300">
                          {track.title}
                        </h3>
                        <p className="text-gray-400 mb-2 text-lg">
                          {track.artist}
                        </p>
                        <p className="text-gray-500 text-sm mb-2">
                          {track.album} • {track.year}
                        </p>
                        <p className="text-gray-500 text-sm mb-2">
                          {track.genre} • {track.duration}
                        </p>
                        <p className="text-gray-400 text-xs mb-4 line-clamp-2">
                          {track.description}
                        </p>
                        
                        {/* YouTube Search Button */}
                        <a
                          href={track.youtube_url || `https://www.youtube.com/results?search_query=${encodeURIComponent(track.title + ' ' + track.artist)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block w-full bg-gradient-to-r from-cyan-400 to-pink-400 text-black font-bold py-3 px-4 rounded-lg text-center hover:from-pink-400 hover:to-cyan-400 transition-all duration-300 transform hover:scale-105"
                        >
                          Find on YouTube
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        {tracks.length === 0 && !loading && !error && (
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-gradient-to-br from-gray-900/30 to-black/30 p-8 rounded-xl border border-cyan-400/20">
              <h3 className="text-2xl font-bold text-cyan-400 mb-4">How it works</h3>
              <p className="text-gray-300 mb-4">
                Simply type how you&apos;re feeling in the search box above. We&apos;ll search through thousands of songs 
                to find the perfect match for your mood.
              </p>
              <p className="text-gray-400 text-sm">
                Try searching for: &quot;happy&quot;, &quot;sad&quot;, &quot;energetic&quot;, &quot;relaxed&quot;, &quot;nostalgic&quot;, &quot;romantic&quot;, or any other mood!
              </p>
            </div>
          </div>
        )}
        </div>
      </div>

      <AudioPlayer />
      
      {/* Music Chatbot */}
      <MusicChatbot 
        isOpen={isChatbotOpen} 
        onToggle={() => setIsChatbotOpen(!isChatbotOpen)} 
      />
    </div>
  );
}
