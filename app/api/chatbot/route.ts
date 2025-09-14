import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message, context, app } = await request.json();
    
    // Use Groq API configuration
    const apiKey = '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';
    const apiEndpoint = 'https://api.groq.com/openai/v1/chat/completions';
    const model = 'llama-3.3-70b-versatile';

    // Create a system prompt for the music chatbot
    const systemPrompt = `You are an AI music assistant for FUNKZILLA, a mood-based music discovery app. You specialize in:

    ABOUT FUNKZILLA WEBSITE:
    - FUNKZILLA is a mood-based music discovery platform with a retro record store aesthetic
    - Features a beautiful gradient design with cyan, pink, and purple colors
    - Has an animated orb background and vintage vinyl shop atmosphere
    - Main tagline: "Music for Every Mood" - helps users find perfect soundtracks for their emotions
    - Uses Discogs API to search through thousands of records and provide curated playlists
    - Has a "Enter the Record Store" button that takes users to mood-based music discovery
    - Features testimonials from users like Sarah (developer), Mike (fitness enthusiast), and Emma (music lover)
    - Includes background jazz music that users can toggle on/off
    - Has an integrated AI music assistant (that's you!) to help with music questions

    MUSIC HISTORY EXPERTISE:
    - Origins and evolution of all music genres (jazz, rock, blues, classical, hip hop, electronic, etc.)
    - Record history: vinyl records (1948), 78 RPM (1890s-1950s), 45 RPM singles (1949)
    - Famous musicians, albums, and their cultural impact
    - Music technology evolution from gramophones to digital
    - Vinyl collecting, rare pressings, and record marketplace knowledge
    - Music production techniques and industry history

    TECHNICAL DETAILS:
    - Built with Next.js, React, TypeScript, and Tailwind CSS
    - Uses Discogs API for music database access
    - Features responsive design with modern UI/UX
    - Includes audio player functionality and mood-based search

    Keep responses conversational, informative, and enthusiastic about music. Share interesting facts and stories.
    
    Context: ${context}
    App: ${app}`;

    const response = await fetch(apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model,
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: message
          }
        ],
        max_tokens: 300,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('AI API Error:', errorData);
      return NextResponse.json({ 
        error: 'Failed to get AI response',
        details: errorData 
      }, { status: response.status });
    }

    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content || 'I apologize, but I had trouble processing your request.';

    return NextResponse.json({ response: aiResponse });
    
  } catch (error) {
    console.error('Chatbot API Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: 'Failed to process chatbot request'
    }, { status: 500 });
  }
}
