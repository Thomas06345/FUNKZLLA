'use client';

import { useEffect, useRef, useState } from 'react';

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.loop = true;
      audio.volume = 0.3; // Set to 30% volume for background music
    }
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={togglePlay}
        className="bg-gradient-to-r from-cyan-400 to-pink-400 text-black px-4 py-2 rounded-full font-bold hover:from-pink-400 hover:to-cyan-400 transition-all duration-300 shadow-lg hover:shadow-cyan-400/50"
      >
        {isPlaying ? '🔊 Jazz On' : '🔇 Jazz Off'}
      </button>
      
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
