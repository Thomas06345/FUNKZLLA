# AudioDB API Setup Guide

This project integrates with the AudioDB API to fetch music data based on user mood input.

## Getting Started

### 1. Get Your AudioDB API Key

1. Visit [The AudioDB API Guide](https://www.theaudiodb.com/api_guide.php)
2. Sign up for a free account
3. Get your API key from the dashboard
4. **Note**: The project now uses AudioDB API v2 with base URL `https://www.theaudiodb.com/api/v2/json`

### 2. Configure Environment Variables

1. Open the `.env.local` file in your project root
2. Replace `your_audiodb_api_key_here` with your actual AudioDB API key:

```env
NEXT_PUBLIC_AUDIODB_API_KEY=your_actual_api_key_here
```

### 3. Restart Your Development Server

After adding the API key, restart your Next.js development server:

```bash
npm run dev
```

## How It Works

### API Integration

The project uses a server-side API route (`/api/music/search`) that:

1. Receives mood input from the frontend
2. **First tries AudioDB API v2** with the mood as a search term
3. **Falls back to curated music data** if API is unavailable or returns no results
4. Searches for mood-related genres (happy → pop, dance, etc.)
5. Combines and deduplicates results
6. Returns formatted track data to the frontend

### Mood-to-Genre Mapping

The system automatically maps mood keywords to relevant music genres:

- **Happy**: pop, dance, reggae, ska, funk, disco
- **Sad**: blues, country, folk, indie, alternative
- **Energetic**: rock, metal, punk, electronic, techno, house
- **Relaxed**: jazz, ambient, chill, lounge, classical, new age
- **Romantic**: r&b, soul, ballad, soft rock, acoustic
- **Nostalgic**: classic rock, oldies, vintage, retro
- **Angry**: metal, punk, hardcore, grunge
- **Peaceful**: ambient, meditation, spa, nature sounds
- **Party**: dance, house, edm, pop, funk, disco
- **Melancholy**: indie, alternative, folk, singer-songwriter

### Fallback System

If the AudioDB API is unavailable or returns no results, the system falls back to curated mock data featuring classic jazz tracks.

## API Endpoints

### GET /api/music/search?mood={mood}

Searches for music tracks based on mood input.

**Parameters:**
- `mood` (string): The mood or feeling to search for

**Response:**
```json
{
  "tracks": [
    {
      "id": "string",
      "title": "string",
      "artist": "string",
      "album": "string",
      "year": "string",
      "genre": "string",
      "mood": "string",
      "cover_image": "string",
      "duration": "string",
      "description": "string",
      "youtube_url": "string"
    }
  ]
}
```

## Features

- **Smart Search**: Searches both track names and mood-related genres
- **Rich Data**: Includes track thumbnails, descriptions, and YouTube links
- **Error Handling**: Graceful fallback to mock data when API is unavailable
- **Security**: API key is stored server-side and not exposed to the client
- **Performance**: Caches results and limits API calls to prevent rate limiting

## Troubleshooting

### No Results Found

If you're not getting results:

1. Check that your API key is correctly set in `.env.local`
2. Verify the API key is valid by testing it directly
3. Try different mood keywords
4. Check the browser console for error messages

### API Rate Limits

The AudioDB API has rate limits. If you hit them:

1. Wait a few minutes before trying again
2. Consider implementing caching for frequently searched moods
3. The system will fall back to mock data if the API is unavailable

### Development vs Production

- **Development**: Uses `NEXT_PUBLIC_AUDIODB_API_KEY` from `.env.local`
- **Production**: Set the environment variable in your hosting platform (Vercel, Netlify, etc.)

## Support

For issues with the AudioDB API itself, visit [The AudioDB Support](https://www.theaudiodb.com/forum/).

For issues with this integration, check the browser console and server logs for error messages.
