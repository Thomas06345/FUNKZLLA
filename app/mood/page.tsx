'use client';

import { useState } from 'react';
import Image from 'next/image';
import Navbar from '../../components/Navbar';
import AudioPlayer from '../../components/AudioPlayer';
import Orb from '../../components/Orb';

interface Track {
  id: number;
  title: string;
  artists: Array<{
    name: string;
  }>;
  basic_information: {
    title: string;
    artists: Array<{
      name: string;
    }>;
    cover_image: string;
    year: number;
  };
  resource_url: string;
}

export default function MoodPage() {
  const [mood, setMood] = useState('');
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchMusic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;

    setLoading(true);
    setError('');
    setTracks([]);

    try {
      // Using Discogs API - Replace YOUR_DISCOGS_KEY and YOUR_DISCOGS_SECRET with actual values
      // Get free API keys at: https://www.discogs.com/settings/developers
      const discogsKey = process.env.NEXT_PUBLIC_DISCOGS_KEY || 'YOUR_DISCOGS_KEY';
      const discogsSecret = process.env.NEXT_PUBLIC_DISCOGS_SECRET || 'YOUR_DISCOGS_SECRET';
      
      if (discogsKey === 'YOUR_DISCOGS_KEY') {
        // Fallback to mock data for demo purposes
        const mockTracks: Track[] = [
          {
            id: 1,
            title: `Jazz for ${mood}`,
            artists: [{ name: 'Miles Davis' }],
            basic_information: {
              title: `Jazz for ${mood}`,
              artists: [{ name: 'Miles Davis' }],
              cover_image: '/placeholder-album.jpg',
              year: 1959
            },
            resource_url: 'https://www.discogs.com/release/1'
          },
          {
            id: 2,
            title: `${mood} Vibes`,
            artists: [{ name: 'John Coltrane' }],
            basic_information: {
              title: `${mood} Vibes`,
              artists: [{ name: 'John Coltrane' }],
              cover_image: '/placeholder-album.jpg',
              year: 1965
            },
            resource_url: 'https://www.discogs.com/release/2'
          },
          {
            id: 3,
            title: `The ${mood} Sessions`,
            artists: [{ name: 'Billie Holiday' }],
            basic_information: {
              title: `The ${mood} Sessions`,
              artists: [{ name: 'Billie Holiday' }],
              cover_image: '/placeholder-album.jpg',
              year: 1958
            },
            resource_url: 'https://www.discogs.com/release/3'
          }
        ];
        setTracks(mockTracks);
        return;
      }

      const response = await fetch(
        `https://api.discogs.com/database/search?q=${encodeURIComponent(mood)}&type=release&per_page=12&key=${discogsKey}&secret=${discogsSecret}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch music');
      }

      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        setTracks(data.results);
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
                        <Image
                          src={track.basic_information.cover_image || '/placeholder-album.jpg'}
                          alt={track.basic_information.title}
                          width={320}
                          height={192}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.src = '/placeholder-album.jpg';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      
                      {/* Track Info */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-cyan-400 transition-colors duration-300">
                          {track.basic_information.title}
                        </h3>
                        <p className="text-gray-400 mb-2 text-lg">
                          {track.basic_information.artists[0]?.name || 'Unknown Artist'}
                        </p>
                        <p className="text-gray-500 text-sm mb-4 line-clamp-1">
                          {track.basic_information.year}
                        </p>
                        
                        {/* YouTube Search Button */}
                        <a
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(track.basic_information.title + ' ' + track.basic_information.artists[0]?.name)}`}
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
    </div>
  );
}
