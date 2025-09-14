import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mood = searchParams.get('mood');
  
  if (!mood) {
    return NextResponse.json({ error: 'Mood parameter is required' }, { status: 400 });
  }

  const apiKey = process.env.NEXT_PUBLIC_AUDIODB_API_KEY;
  
  if (!apiKey || apiKey === 'your_audiodb_api_key_here') {
    return NextResponse.json({ 
      error: 'AudioDB API key not configured',
      tracks: [] 
    }, { status: 200 });
  }

  try {
    // Search for tracks by mood using AudioDB API
    const searchUrl = `https://theaudiodb.com/api/v1/json/${apiKey}/searchtrack.php?s=${encodeURIComponent(mood)}`;
    
    console.log('Searching AudioDB with URL:', searchUrl);
    
    const response = await fetch(searchUrl);
    
    if (!response.ok) {
      console.log('AudioDB API error:', response.status, response.statusText);
      throw new Error(`AudioDB API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('AudioDB response:', data);
    
    const tracks = data.track || [];
    
    if (tracks.length === 0) {
      console.log('No tracks found from AudioDB, using fallback data');
      // Return fallback data when no tracks found
      const fallbackTracks = getFallbackTracks(mood);
      return NextResponse.json({ tracks: fallbackTracks });
    }

    // Also search for mood-related genres
    const moodGenres = getMoodGenres(mood);
    const genreTracks: Array<{
      idTrack?: string;
      strTrack?: string;
      strArtist?: string;
      strAlbum?: string;
      strGenre?: string;
      strMood?: string;
      strTrackThumb?: string;
      intDuration?: string;
      strDescriptionEN?: string;
      strDescriptionDE?: string;
      strMusicVid?: string;
    }> = [];
    
    for (const genre of moodGenres.slice(0, 3)) { // Limit to 3 genre searches
      try {
        const genreUrl = `https://theaudiodb.com/api/v1/json/${apiKey}/searchtrack.php?s=${encodeURIComponent(genre)}`;
        const genreResponse = await fetch(genreUrl);
        
        if (genreResponse.ok) {
          const genreData = await genreResponse.json();
          if (genreData.track) {
            genreTracks.push(...genreData.track.slice(0, 2)); // Limit to 2 tracks per genre
          }
        }
      } catch (error) {
        console.error(`Error searching genre ${genre}:`, error);
      }
    }

    // Combine and deduplicate results
    const allTracks = [...tracks, ...genreTracks];
    const uniqueTracks = allTracks.filter((track, index, self) => 
      index === self.findIndex(t => t.idTrack === track.idTrack)
    );

    // Convert to our format
    const convertedTracks = uniqueTracks.slice(0, 12).map((track, index) => ({
      id: track.idTrack || index.toString(),
      title: track.strTrack || 'Unknown Track',
      artist: track.strArtist || 'Unknown Artist',
      album: track.strAlbum || 'Unknown Album',
      year: new Date().getFullYear().toString(),
      genre: track.strGenre || 'Unknown Genre',
      mood: track.strMood || mood,
      cover_image: track.strTrackThumb || '/placeholder-album.jpg',
      duration: track.intDuration ? 
        `${Math.floor(parseInt(track.intDuration) / 60)}:${(parseInt(track.intDuration) % 60).toString().padStart(2, '0')}` : 
        'Unknown',
      description: track.strDescriptionEN || track.strDescriptionDE || `A ${mood} track by ${track.strArtist}`,
      youtube_url: track.strMusicVid || `https://www.youtube.com/results?search_query=${encodeURIComponent(track.strTrack + ' ' + track.strArtist)}`
    }));

    return NextResponse.json({ tracks: convertedTracks });
  } catch (error) {
    console.error('AudioDB API error:', error);
    // Return fallback data when API fails
    const fallbackTracks = getFallbackTracks(mood);
    return NextResponse.json({ tracks: fallbackTracks });
  }
}

function getFallbackTracks(mood: string) {
  const moodTracks: { [key: string]: Array<{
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
    youtube_url: string;
  }> } = {
    'happy': [
      {
        id: '1',
        title: 'Happy',
        artist: 'Pharrell Williams',
        album: 'Girl',
        year: '2013',
        genre: 'Pop',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '3:53',
        description: 'An upbeat pop song that will make you feel happy and energetic',
        youtube_url: 'https://www.youtube.com/results?search_query=Pharrell+Williams+Happy'
      },
      {
        id: '2',
        title: 'Good Vibrations',
        artist: 'The Beach Boys',
        album: 'Smiley Smile',
        year: '1966',
        genre: 'Pop Rock',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '3:37',
        description: 'A classic feel-good song with beautiful harmonies',
        youtube_url: 'https://www.youtube.com/results?search_query=Beach+Boys+Good+Vibrations'
      },
      {
        id: '3',
        title: 'Walking on Sunshine',
        artist: 'Katrina and the Waves',
        album: 'Walking on Sunshine',
        year: '1985',
        genre: 'Pop Rock',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '3:58',
        description: 'An infectious pop song that radiates positivity',
        youtube_url: 'https://www.youtube.com/results?search_query=Katrina+Waves+Walking+on+Sunshine'
      }
    ],
    'sad': [
      {
        id: '4',
        title: 'Hurt',
        artist: 'Johnny Cash',
        album: 'American IV: The Man Comes Around',
        year: '2002',
        genre: 'Country',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '3:38',
        description: 'A deeply emotional and introspective song',
        youtube_url: 'https://www.youtube.com/results?search_query=Johnny+Cash+Hurt'
      },
      {
        id: '5',
        title: 'Mad World',
        artist: 'Gary Jules',
        album: 'Trading Snakeoil for Wolftickets',
        year: '2001',
        genre: 'Alternative',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '3:09',
        description: 'A hauntingly beautiful cover that captures melancholy',
        youtube_url: 'https://www.youtube.com/results?search_query=Gary+Jules+Mad+World'
      },
      {
        id: '6',
        title: 'The Sound of Silence',
        artist: 'Simon & Garfunkel',
        album: 'Sounds of Silence',
        year: '1966',
        genre: 'Folk Rock',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '3:05',
        description: 'A timeless folk classic about isolation and sadness',
        youtube_url: 'https://www.youtube.com/results?search_query=Simon+Garfunkel+Sound+of+Silence'
      }
    ],
    'energetic': [
      {
        id: '7',
        title: 'Eye of the Tiger',
        artist: 'Survivor',
        album: 'Eye of the Tiger',
        year: '1982',
        genre: 'Rock',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '4:04',
        description: 'An empowering rock anthem that pumps you up',
        youtube_url: 'https://www.youtube.com/results?search_query=Survivor+Eye+of+the+Tiger'
      },
      {
        id: '8',
        title: 'Thunderstruck',
        artist: 'AC/DC',
        album: 'The Razors Edge',
        year: '1990',
        genre: 'Hard Rock',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '4:52',
        description: 'A high-energy rock classic that gets your blood pumping',
        youtube_url: 'https://www.youtube.com/results?search_query=AC+DC+Thunderstruck'
      },
      {
        id: '9',
        title: 'We Will Rock You',
        artist: 'Queen',
        album: 'News of the World',
        year: '1977',
        genre: 'Rock',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '2:02',
        description: 'An iconic stadium anthem that energizes any crowd',
        youtube_url: 'https://www.youtube.com/results?search_query=Queen+We+Will+Rock+You'
      }
    ],
    'relaxed': [
      {
        id: '10',
        title: 'Weightless',
        artist: 'Marconi Union',
        album: 'Weightless',
        year: '2011',
        genre: 'Ambient',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '8:10',
        description: 'Scientifically designed to reduce stress and anxiety',
        youtube_url: 'https://www.youtube.com/results?search_query=Marconi+Union+Weightless'
      },
      {
        id: '11',
        title: 'Clair de Lune',
        artist: 'Claude Debussy',
        album: 'Suite Bergamasque',
        year: '1905',
        genre: 'Classical',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '4:47',
        description: 'A beautiful classical piece that soothes the soul',
        youtube_url: 'https://www.youtube.com/results?search_query=Debussy+Clair+de+Lune'
      },
      {
        id: '12',
        title: 'Blue in Green',
        artist: 'Miles Davis',
        album: 'Kind of Blue',
        year: '1959',
        genre: 'Jazz',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '5:37',
        description: 'A contemplative jazz masterpiece for quiet moments',
        youtube_url: 'https://www.youtube.com/results?search_query=Miles+Davis+Blue+in+Green'
      }
    ]
  };

  return moodTracks[mood.toLowerCase()] || moodTracks['happy'];
}

function getMoodGenres(mood: string): string[] {
  const moodToGenres: { [key: string]: string[] } = {
    'happy': ['pop', 'dance', 'reggae', 'ska', 'funk', 'disco'],
    'sad': ['blues', 'country', 'folk', 'indie', 'alternative'],
    'energetic': ['rock', 'metal', 'punk', 'electronic', 'techno', 'house'],
    'relaxed': ['jazz', 'ambient', 'chill', 'lounge', 'classical', 'new age'],
    'romantic': ['r&b', 'soul', 'ballad', 'soft rock', 'acoustic'],
    'nostalgic': ['classic rock', 'oldies', 'vintage', 'retro'],
    'angry': ['metal', 'punk', 'hardcore', 'grunge'],
    'peaceful': ['ambient', 'meditation', 'spa', 'nature sounds'],
    'party': ['dance', 'house', 'edm', 'pop', 'funk', 'disco'],
    'melancholy': ['indie', 'alternative', 'folk', 'singer-songwriter']
  };

  const lowerMood = mood.toLowerCase();
  return moodToGenres[lowerMood] || [mood];
}
