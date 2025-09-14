import { NextRequest, NextResponse } from 'next/server';
import { discogsService } from '../../../../services/discogs';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mood = searchParams.get('mood');
  
  if (!mood) {
    return NextResponse.json({ error: 'Mood parameter is required' }, { status: 400 });
  }

  try {
    console.log('Searching Discogs for mood:', mood);
    
    // Try to get releases from Discogs API
    const discogsReleases = await discogsService.getReleasesByMood(mood);
    
    console.log(`Discogs API returned ${discogsReleases.length} releases for mood: ${mood}`);
    
    if (discogsReleases.length > 0) {
      console.log(`Found ${discogsReleases.length} releases from Discogs`);
      
      // Convert Discogs releases to our format and limit to 3 results
      const convertedTracks = discogsReleases.slice(0, 3).map((release, index) => {
        const artist = release.artists && release.artists.length > 0 ? release.artists[0].name : 'Unknown Artist';
        const firstTrack = release.tracklist && release.tracklist.length > 0 ? release.tracklist[0] : null;
        
        return {
          id: release.id.toString(),
          title: firstTrack ? firstTrack.title : release.title,
          artist: artist,
          album: release.title,
          year: release.year ? release.year.toString() : 'Unknown',
          genre: release.genres && release.genres.length > 0 ? release.genres[0] : 'Unknown Genre',
          mood: mood,
          cover_image: release.cover_image || release.thumb || '/placeholder-album.jpg',
          duration: firstTrack && firstTrack.duration ? firstTrack.duration : 'Unknown',
          description: `A ${mood} release by ${artist} from ${release.year || 'unknown year'}`,
          youtube_url: `https://www.youtube.com/results?search_query=${encodeURIComponent((firstTrack ? firstTrack.title : release.title) + ' ' + artist)}`
        };
      });

      return NextResponse.json({ tracks: convertedTracks });
    } else {
      console.log('No releases found from Discogs, using fallback data for mood:', mood);
      const fallbackTracks = getFallbackTracks(mood);
      console.log(`Fallback returned ${fallbackTracks.length} tracks for mood: ${mood}`);
      return NextResponse.json({ tracks: fallbackTracks });
    }
  } catch (error) {
    console.error('Discogs API error:', error);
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
    ],
    'romantic': [
      {
        id: '13',
        title: 'Perfect',
        artist: 'Ed Sheeran',
        album: '÷ (Divide)',
        year: '2017',
        genre: 'Pop',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '4:23',
        description: 'A beautiful love song perfect for romantic moments',
        youtube_url: 'https://www.youtube.com/results?search_query=Ed+Sheeran+Perfect'
      },
      {
        id: '14',
        title: 'All of Me',
        artist: 'John Legend',
        album: 'Love in the Future',
        year: '2013',
        genre: 'R&B',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '4:29',
        description: 'A heartfelt ballad about unconditional love',
        youtube_url: 'https://www.youtube.com/results?search_query=John+Legend+All+of+Me'
      },
      {
        id: '15',
        title: 'Thinking Out Loud',
        artist: 'Ed Sheeran',
        album: 'x (Multiply)',
        year: '2014',
        genre: 'Pop',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '4:41',
        description: 'A timeless love song about growing old together',
        youtube_url: 'https://www.youtube.com/results?search_query=Ed+Sheeran+Thinking+Out+Loud'
      }
    ],
    'nostalgic': [
      {
        id: '16',
        title: 'Yesterday',
        artist: 'The Beatles',
        album: 'Help!',
        year: '1965',
        genre: 'Rock',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '2:05',
        description: 'A timeless classic about longing for the past',
        youtube_url: 'https://www.youtube.com/results?search_query=Beatles+Yesterday'
      },
      {
        id: '17',
        title: 'Hotel California',
        artist: 'Eagles',
        album: 'Hotel California',
        year: '1976',
        genre: 'Rock',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '6:30',
        description: 'An iconic rock anthem that captures the spirit of the 70s',
        youtube_url: 'https://www.youtube.com/results?search_query=Eagles+Hotel+California'
      },
      {
        id: '18',
        title: 'Bohemian Rhapsody',
        artist: 'Queen',
        album: 'A Night at the Opera',
        year: '1975',
        genre: 'Rock',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '5:55',
        description: 'A legendary rock opera that defined a generation',
        youtube_url: 'https://www.youtube.com/results?search_query=Queen+Bohemian+Rhapsody'
      }
    ],
    'angry': [
      {
        id: '19',
        title: 'Enter Sandman',
        artist: 'Metallica',
        album: 'Metallica',
        year: '1991',
        genre: 'Metal',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '5:31',
        description: 'A powerful metal anthem that channels raw energy',
        youtube_url: 'https://www.youtube.com/results?search_query=Metallica+Enter+Sandman'
      },
      {
        id: '20',
        title: 'Killing in the Name',
        artist: 'Rage Against the Machine',
        album: 'Rage Against the Machine',
        year: '1992',
        genre: 'Rap Metal',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '5:13',
        description: 'An aggressive protest song with intense energy',
        youtube_url: 'https://www.youtube.com/results?search_query=Rage+Against+Machine+Killing+Name'
      },
      {
        id: '21',
        title: 'Smells Like Teen Spirit',
        artist: 'Nirvana',
        album: 'Nevermind',
        year: '1991',
        genre: 'Grunge',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '5:01',
        description: 'The grunge anthem that defined a generation',
        youtube_url: 'https://www.youtube.com/results?search_query=Nirvana+Smells+Like+Teen+Spirit'
      }
    ],
    'peaceful': [
      {
        id: '22',
        title: 'Orinoco Flow',
        artist: 'Enya',
        album: 'Watermark',
        year: '1988',
        genre: 'New Age',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '4:26',
        description: 'A serene new age classic that brings inner peace',
        youtube_url: 'https://www.youtube.com/results?search_query=Enya+Orinoco+Flow'
      },
      {
        id: '23',
        title: 'Only Time',
        artist: 'Enya',
        album: 'A Day Without Rain',
        year: '2000',
        genre: 'New Age',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '3:38',
        description: 'A meditative piece perfect for reflection',
        youtube_url: 'https://www.youtube.com/results?search_query=Enya+Only+Time'
      },
      {
        id: '24',
        title: 'Weightless',
        artist: 'Marconi Union',
        album: 'Weightless',
        year: '2011',
        genre: 'Ambient',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '8:10',
        description: 'The most relaxing song ever recorded',
        youtube_url: 'https://www.youtube.com/results?search_query=Marconi+Union+Weightless'
      }
    ],
    'party': [
      {
        id: '25',
        title: 'Get Lucky',
        artist: 'Daft Punk',
        album: 'Random Access Memories',
        year: '2013',
        genre: 'Electronic',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '6:09',
        description: 'A funky electronic anthem perfect for dancing',
        youtube_url: 'https://www.youtube.com/results?search_query=Daft+Punk+Get+Lucky'
      },
      {
        id: '26',
        title: 'Uptown Funk',
        artist: 'Bruno Mars',
        album: 'Uptown Special',
        year: '2014',
        genre: 'Funk',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '4:30',
        description: 'An infectious funk song that gets everyone moving',
        youtube_url: 'https://www.youtube.com/results?search_query=Bruno+Mars+Uptown+Funk'
      },
      {
        id: '27',
        title: 'I Gotta Feeling',
        artist: 'The Black Eyed Peas',
        album: 'The E.N.D.',
        year: '2009',
        genre: 'Pop',
        mood: mood,
        cover_image: '/placeholder-album.jpg',
        duration: '4:49',
        description: 'The ultimate party anthem that celebrates good times',
        youtube_url: 'https://www.youtube.com/results?search_query=Black+Eyed+Peas+I+Gotta+Feeling'
      }
    ]
  };

  // Try to find a match for the mood, including partial matches
  const lowerMood = mood.toLowerCase();
  
  // Check for exact matches first
  if (moodTracks[lowerMood]) {
    // Add some randomization to the order of tracks
    const tracks = [...moodTracks[lowerMood]];
    for (let i = tracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
    }
    return tracks;
  }
  
  // Check for partial matches
  for (const [key, tracks] of Object.entries(moodTracks)) {
    if (lowerMood.includes(key) || key.includes(lowerMood)) {
      // Add some randomization to the order of tracks
      const shuffledTracks = [...tracks];
      for (let i = shuffledTracks.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledTracks[i], shuffledTracks[j]] = [shuffledTracks[j], shuffledTracks[i]];
      }
      return shuffledTracks;
    }
  }
  
  // Check for common mood keywords
  if (lowerMood.includes('joy') || lowerMood.includes('cheer') || lowerMood.includes('upbeat')) {
    const tracks = [...moodTracks['happy']];
    for (let i = tracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
    }
    return tracks;
  }
  if (lowerMood.includes('down') || lowerMood.includes('blue') || lowerMood.includes('melancholy')) {
    const tracks = [...moodTracks['sad']];
    for (let i = tracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
    }
    return tracks;
  }
  if (lowerMood.includes('pump') || lowerMood.includes('energy') || lowerMood.includes('intense')) {
    const tracks = [...moodTracks['energetic']];
    for (let i = tracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
    }
    return tracks;
  }
  if (lowerMood.includes('calm') || lowerMood.includes('peace') || lowerMood.includes('chill')) {
    const tracks = [...moodTracks['relaxed']];
    for (let i = tracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
    }
    return tracks;
  }
  
  // Try to find a more appropriate default based on mood keywords
  if (lowerMood.includes('sad') || lowerMood.includes('down') || lowerMood.includes('blue') || lowerMood.includes('melancholy') || lowerMood.includes('lonely')) {
    const tracks = [...moodTracks['sad']];
    for (let i = tracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
    }
    return tracks;
  }
  if (lowerMood.includes('energy') || lowerMood.includes('pump') || lowerMood.includes('intense') || lowerMood.includes('motivated') || lowerMood.includes('excited')) {
    const tracks = [...moodTracks['energetic']];
    for (let i = tracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
    }
    return tracks;
  }
  if (lowerMood.includes('calm') || lowerMood.includes('peace') || lowerMood.includes('chill') || lowerMood.includes('mellow') || lowerMood.includes('relax')) {
    const tracks = [...moodTracks['relaxed']];
    for (let i = tracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
    }
    return tracks;
  }
  
  // Default to happy if no match found
  const tracks = [...moodTracks['happy']];
  for (let i = tracks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
  }
  return tracks;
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
