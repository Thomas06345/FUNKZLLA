'use client';

import { useEffect, useRef, useState } from 'react';

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [showControls, setShowControls] = useState(false);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => {
          console.error("Error playing audio:", e);
          // Show user-friendly error message
          alert("Could not play the music. Please check if your browser allows autoplay.");
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.loop = true;
      audio.volume = volume;
      
      // Handle audio events
      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);
      const handleEnded = () => setIsPlaying(false);
      
      audio.addEventListener('play', handlePlay);
      audio.addEventListener('pause', handlePause);
      audio.addEventListener('ended', handleEnded);
      
      return () => {
        audio.removeEventListener('play', handlePlay);
        audio.removeEventListener('pause', handlePause);
        audio.removeEventListener('ended', handleEnded);
      };
    }
  }, [volume]);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Main Play/Pause Button */}
      <div className="flex flex-col items-end space-y-2">
        <button
          onClick={togglePlay}
          className="bg-gradient-to-r from-cyan-400 to-pink-400 text-black px-4 py-2 rounded-full font-bold hover:from-pink-400 hover:to-cyan-400 transition-all duration-300 shadow-lg hover:shadow-cyan-400/50 flex items-center space-x-2"
        >
          <span>{isPlaying ? '🔊' : '🔇'}</span>
          <span>{isPlaying ? 'Jazz On' : 'Jazz Off'}</span>
        </button>
        
        {/* Volume Control Button */}
        <button
          onClick={() => setShowControls(!showControls)}
          className="bg-gray-800 text-white px-3 py-1 rounded-full text-sm hover:bg-gray-700 transition-colors duration-300"
        >
          🔊
        </button>
        
        {/* Volume Slider */}
        {showControls && (
          <div className="bg-gray-800 bg-opacity-90 backdrop-blur-sm p-3 rounded-lg shadow-lg">
            <div className="flex items-center space-x-2">
              <span className="text-white text-sm">Volume:</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={handleVolumeChange}
                className="w-20"
              />
              <span className="text-white text-sm">{Math.round(volume * 100)}%</span>
            </div>
          </div>
        )}
      </div>
      
      <audio
        ref={audioRef}
        preload="auto"
      >
        <source src="/jazz-background.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}
