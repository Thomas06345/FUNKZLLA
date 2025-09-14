'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface MusicChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
  apiEndpoint?: string; // Optional API endpoint for AI responses
}

export default function MusicChatbot({ isOpen, onToggle, apiEndpoint }: MusicChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "🤖 Hi! I'm your AI music assistant. I can chat about music history, records, vinyl collecting, and this app. What would you like to explore?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const musicKnowledge = {
    // Record History
    records: {
      "vinyl": "Vinyl records were first introduced in 1948 by Columbia Records. The 12-inch LP (Long Play) format could hold up to 22 minutes per side, revolutionizing how people consumed music. The format peaked in the 1970s before CDs took over in the 1980s.",
      "78 rpm": "78 RPM records were the standard from the 1890s to the 1950s. Made of shellac, they were brittle and could only hold about 3-4 minutes per side. They were replaced by the more durable vinyl LPs.",
      "45 rpm": "45 RPM singles were introduced by RCA Victor in 1949. The smaller 7-inch format was perfect for hit songs and became the standard for singles throughout the rock era.",
      "first record": "The first commercial record was made by Emile Berliner in 1889. It was a 5-inch disc made of hard rubber, playing at 70 RPM.",
      "gramophone": "The gramophone was invented by Emile Berliner in 1887. Unlike Edison's phonograph which used cylinders, the gramophone used flat discs, which became the standard format we still use today."
    },
    
    // Music History
    history: {
      "jazz": "Jazz originated in New Orleans in the late 19th/early 20th century, blending African musical traditions with European harmony. Key figures include Louis Armstrong, Duke Ellington, and Charlie Parker.",
      "rock": "Rock and roll emerged in the 1950s, combining rhythm and blues with country music. Elvis Presley, Chuck Berry, and Little Richard were among the pioneers who shaped the genre.",
      "blues": "The blues developed in the American South in the late 19th century, rooted in African-American spirituals and work songs. It became the foundation for rock, jazz, and R&B.",
      "classical": "Classical music spans from the 11th century to present day, with major periods including Baroque (1600-1750), Classical (1750-1820), Romantic (1820-1900), and Modern (1900-present).",
      "hip hop": "Hip hop began in the Bronx, New York in the 1970s, with DJ Kool Herc credited as one of the founding fathers. It encompasses rapping, DJing, breakdancing, and graffiti art.",
      "electronic": "Electronic music emerged in the 1950s with pioneers like Karlheinz Stockhausen. It evolved through synthesizers in the 1970s and became mainstream with house and techno in the 1980s."
    },
    
    // App Information
    app: {
      "funkzilla": "Funkzilla is a mood-based music discovery app that helps you find the perfect songs based on how you're feeling. It uses the Discogs API to search through thousands of records and provides curated playlists for different moods.",
      "discogs": "Discogs is the world's largest music database and marketplace. It contains information about millions of records, CDs, and other music formats, making it perfect for discovering new music.",
      "mood search": "The mood search feature analyzes your emotional state and finds music that matches your feelings. It searches through genres, artists, and songs that are known to evoke or complement specific moods.",
      "how it works": "Funkzilla works by taking your mood input, mapping it to relevant music genres, searching the Discogs database for matching releases, and presenting you with 3 carefully selected songs that match your emotional state."
    }
  };

  const generateResponse = async (userMessage: string): Promise<string> => {
    // Try to get AI response from our API route
    try {
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          context: 'music_history_and_records',
          app: 'funkzilla'
        }),
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.response) {
          return data.response;
        }
      } else {
        const errorData = await response.json();
        console.error('AI API Error:', errorData);
        // If it's an API key error, show a helpful message
        if (errorData.error?.includes('API key')) {
          return "🔑 To enable AI responses, please add your API key to the .env.local file. For now, I'll use my built-in music knowledge!";
        }
      }
    } catch (error) {
      console.error('AI API Error:', error);
      // Fall back to local responses if API fails
    }
    
    // Local knowledge base responses
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for record-related questions
    for (const [key, value] of Object.entries(musicKnowledge.records)) {
      if (lowerMessage.includes(key)) {
        return value;
      }
    }
    
    // Check for music history questions
    for (const [key, value] of Object.entries(musicKnowledge.history)) {
      if (lowerMessage.includes(key)) {
        return value;
      }
    }
    
    // Check for app-related questions
    for (const [key, value] of Object.entries(musicKnowledge.app)) {
      if (lowerMessage.includes(key)) {
        return value;
      }
    }
    
    // General music questions
    if (lowerMessage.includes('music') && (lowerMessage.includes('history') || lowerMessage.includes('origin'))) {
      return "Music has been part of human culture for thousands of years. The earliest known musical instruments date back 40,000 years. Music evolved from simple rhythms and chants to complex compositions, with each culture developing its own unique styles and traditions.";
    }
    
    if (lowerMessage.includes('record') && (lowerMessage.includes('collect') || lowerMessage.includes('collecting'))) {
      return "Record collecting became popular in the 1960s and 1970s. Collectors often seek rare pressings, first editions, or records in mint condition. Some of the most valuable records include The Beatles' 'Yesterday and Today' butcher cover and Elvis Presley's first single.";
    }
    
    if (lowerMessage.includes('vinyl') && (lowerMessage.includes('comeback') || lowerMessage.includes('resurgence'))) {
      return "Vinyl records have experienced a major comeback since the early 2000s. In 2020, vinyl sales surpassed CD sales for the first time since 1986. The tactile experience, larger artwork, and warmer sound quality have attracted both new and returning listeners.";
    }
    
    // AI-specific responses
    if (lowerMessage.includes('ai') || lowerMessage.includes('artificial intelligence')) {
      return "I'm an AI assistant specialized in music history and records! I can discuss everything from the origins of jazz to the technical details of vinyl pressing. I'm designed to help music lovers learn and discover more about their passion.";
    }
    
    if (lowerMessage.includes('learn') || lowerMessage.includes('teach')) {
      return "I'd love to teach you about music! I can explain the history of different genres, how records are made, the evolution of music technology, or help you understand how Funkzilla works. What specific aspect of music interests you most?";
    }
    
    // Default responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! I'm your AI music assistant. I can chat about music history, records, vinyl collecting, and this app. What would you like to explore?";
    }
    
    if (lowerMessage.includes('help')) {
      return "I can help you with:\n• Music history and origins of different genres\n• Information about records, vinyl, and collecting\n• Details about how Funkzilla works\n• Facts about famous musicians and albums\n• AI-powered music recommendations\n\nJust ask me anything music-related!";
    }
    
    return "That's an interesting question! I'm an AI specialized in music history, records, and this app. Could you ask me something more specific about music, vinyl records, or how Funkzilla works? I'm here to help you learn!";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay and get response
    setTimeout(async () => {
      const response = await generateResponse(inputValue);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        isUser: false,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button - Positioned above the jazz button */}
      <button
        onClick={onToggle}
        className={`fixed bottom-32 right-4 z-50 w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
          isOpen 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-gradient-to-r from-cyan-400 to-pink-400 hover:from-pink-400 hover:to-cyan-400'
        } text-white flex items-center justify-center group`}
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-48 right-4 z-40 w-80 h-96 bg-gray-900 border border-cyan-400/30 rounded-xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-cyan-400 to-pink-400 p-4 text-black">
            <h3 className="font-bold text-lg">🤖 AI Music Assistant</h3>
            <p className="text-sm opacity-80">Ask me about music history, records, or this app!</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.isUser
                      ? 'bg-gradient-to-r from-cyan-400 to-pink-400 text-black'
                      : 'bg-gray-800 text-white border border-gray-700'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.isUser ? 'text-gray-700' : 'text-gray-400'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-800 text-white border border-gray-700 px-4 py-2 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about music history, records, or this app..."
                className="flex-1 px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-pink-400 text-black font-bold rounded-lg hover:from-pink-400 hover:to-cyan-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
