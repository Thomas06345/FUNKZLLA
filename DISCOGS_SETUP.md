# Discogs API Setup Guide

This project now uses the Discogs API to fetch music data based on user mood input. Discogs has a much more comprehensive database with better music metadata.

## Getting Started

### 1. Get Your Discogs API Token

1. **Create a Discogs Account** (if you don't have one):
   - Visit [Discogs.com](https://www.discogs.com)
   - Sign up for a free account

2. **Generate Your User Token**:
   - Go to [Discogs Developer Settings](https://www.discogs.com/settings/developers)
   - Click "Generate new token"
   - Give it a name like "Funkzilla App"
   - Copy the generated token (it looks like: `abc123def456ghi789...`)

### 2. Configure Environment Variables

1. **Create a `.env.local` file** in your project root (`funkzilla/.env.local`):
   ```env
   # Discogs API Configuration
   DISCOGS_USER_TOKEN=your_discogs_token_here
   ```

2. **Replace `your_discogs_token_here`** with your actual token from step 1.

3. **Restart your development server**:
   ```bash
   npm run dev
   ```

### 3. API Rate Limits

Discogs API has the following rate limits:
- **60 requests per minute** for authenticated requests (with token)
- **25 requests per minute** for unauthenticated requests

The app is designed to respect these limits with smart caching and fallback strategies.

## How It Works

### API Integration

The project uses a server-side API route (`/api/music/search`) that:

1. **Receives mood input** from the frontend
2. **Searches Discogs database** for releases matching the mood
3. **Falls back to genre searches** if direct mood search fails
4. **Uses fallback terms** if genre search fails
5. **Returns curated fallback data** if all API calls fail
6. **Converts Discogs data** to our app format

### Mood-to-Genre Mapping

The system maps mood keywords to Discogs genres:

- **Happy**: Pop, Dance, Reggae, Ska, Funk, Disco, Soul
- **Sad**: Blues, Country, Folk, Indie, Alternative, Singer-Songwriter
- **Energetic**: Rock, Metal, Punk, Electronic, Techno, House, Hardcore
- **Relaxed**: Jazz, Ambient, Chillout, Lounge, Classical, New Age, Downtempo
- **Romantic**: R&B, Soul, Ballad, Soft Rock, Acoustic, Smooth Jazz
- **Nostalgic**: Classic Rock, Oldies, Vintage, Retro, Psychedelic Rock
- **Angry**: Metal, Punk, Hardcore, Grunge, Thrash Metal
- **Peaceful**: Ambient, Meditation, New Age, Classical, Minimal
- **Party**: Dance, House, EDM, Pop, Funk, Disco, Techno
- **Melancholy**: Indie, Alternative, Folk, Singer-Songwriter, Slowcore

### Search Strategy

1. **Direct Search**: Searches for the mood keyword directly
2. **Genre Search**: If no results, searches for mood-related genres
3. **Fallback Terms**: If still no results, tries related search terms
4. **Fallback Data**: If all API calls fail, uses curated tracks

## API Endpoints

### GET /api/music/search?mood={mood}

Searches for music releases based on mood input.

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

- **Real-time Search**: Uses Discogs API to find actual music releases
- **Rich Metadata**: Includes artist, album, year, genre, and cover images
- **Smart Fallbacks**: Multiple fallback strategies ensure users always get results
- **Rate Limit Respect**: Built-in rate limiting and caching
- **Error Handling**: Graceful fallback to curated data when API fails
- **YouTube Integration**: Generates YouTube search URLs for each track

## Troubleshooting

### No Results Found

If you're not getting results:

1. **Check your API token** in `.env.local`
2. **Verify the token is valid** by testing it directly
3. **Try different mood keywords**
4. **Check the browser console** for error messages
5. **Check server logs** for API errors

### API Rate Limits

If you hit rate limits:

1. **Wait a few minutes** before trying again
2. **The app will automatically fall back** to curated data
3. **Consider implementing caching** for frequently searched moods

### Development vs Production

- **Development**: Uses `DISCOGS_USER_TOKEN` from `.env.local`
- **Production**: Set the environment variable in your hosting platform (Vercel, Netlify, etc.)

## Testing Your Setup

1. **Start the development server**: `npm run dev`
2. **Visit the mood page**: Navigate to `/mood`
3. **Search for music**: Enter any mood (happy, sad, energetic, etc.)
4. **Check the console**: Look for "Searching Discogs for mood: [your-mood]"
5. **Verify results**: You should see real music data from Discogs

## Support

- **Discogs API Documentation**: [https://www.discogs.com/developers/](https://www.discogs.com/developers/)
- **Discogs Support**: [https://www.discogs.com/forum/](https://www.discogs.com/forum/)
- **For app issues**: Check browser console and server logs for error messages

## Why Discogs?

Discogs is superior to AudioDB because:

- **Larger Database**: Over 15 million releases vs AudioDB's limited catalog
- **Better Metadata**: More accurate artist, album, and track information
- **Rich Genres**: Comprehensive genre and style classifications
- **High-Quality Images**: Better cover art and release images
- **Active Community**: Constantly updated by music enthusiasts
- **Reliable API**: More stable and well-documented API
