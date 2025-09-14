// AudioDB API Service
// Documentation: https://www.theaudiodb.com/api_guide.php

export interface AudioDBTrack {
  idTrack: string;
  idAlbum: string;
  idArtist: string;
  idLyric: string;
  strTrack: string;
  strAlbum: string;
  strArtist: string;
  strArtistAlternate: string;
  intCD: string;
  intDuration: string;
  strGenre: string;
  strMood: string;
  strStyle: string;
  strTheme: string;
  strDescriptionEN: string;
  strDescriptionDE: string;
  strDescriptionFR: string;
  strDescriptionCN: string;
  strDescriptionIT: string;
  strDescriptionJP: string;
  strDescriptionRU: string;
  strDescriptionES: string;
  strDescriptionPT: string;
  strDescriptionSE: string;
  strDescriptionNL: string;
  strDescriptionHU: string;
  strDescriptionNO: string;
  strDescriptionIL: string;
  strDescriptionPL: string;
  strTrackThumb: string;
  strTrackLyrics: string;
  strMusicVid: string;
  strMusicVidDirector: string;
  strMusicVidCompany: string;
  strMusicVidScreen1: string;
  strMusicVidScreen2: string;
  strMusicVidScreen3: string;
  intMusicVidViews: string;
  intMusicVidLikes: string;
  intMusicVidDislikes: string;
  intMusicVidFavorites: string;
  intMusicVidComments: string;
  intTrackNumber: string;
  intLoved: string;
  intScore: string;
  intScoreVotes: string;
  intTotalListeners: string;
  intTotalPlays: string;
  strMusicBrainzID: string;
  strMusicBrainzAlbumID: string;
  strMusicBrainzArtistID: string;
  strLocked: string;
}

export interface AudioDBAlbum {
  idAlbum: string;
  idArtist: string;
  strAlbum: string;
  strArtist: string;
  strArtistAlternate: string;
  intYearReleased: string;
  strStyle: string;
  strGenre: string;
  strLabel: string;
  strReleaseFormat: string;
  intSales: string;
  strAlbumThumb: string;
  strAlbumThumbHQ: string;
  strAlbumThumbBack: string;
  strAlbumCDart: string;
  strAlbumSpine: string;
  strAlbum3DCase: string;
  strAlbum3DFlat: string;
  strAlbum3DFace: string;
  strAlbum3DThumb: string;
  strDescriptionEN: string;
  strDescriptionDE: string;
  strDescriptionFR: string;
  strDescriptionCN: string;
  strDescriptionIT: string;
  strDescriptionJP: string;
  strDescriptionRU: string;
  strDescriptionES: string;
  strDescriptionPT: string;
  strDescriptionSE: string;
  strDescriptionNL: string;
  strDescriptionHU: string;
  strDescriptionNO: string;
  strDescriptionIL: string;
  strDescriptionPL: string;
  intLoved: string;
  intScore: string;
  intScoreVotes: string;
  strReview: string;
  strMood: string;
  strTheme: string;
  strSpeed: string;
  strLocation: string;
  strMusicBrainzID: string;
  strMusicBrainzArtistID: string;
  strAllMusicID: string;
  strBBCReviewID: string;
  strRateYourMusicID: string;
  strDiscogsID: string;
  strWikidataID: string;
  strWikipediaID: string;
  strGeniusID: string;
  strLastFMChart: string;
  strLocked: string;
}

export interface AudioDBArtist {
  idArtist: string;
  strArtist: string;
  strArtistAlternate: string;
  strArtistStripped: string;
  strStyle: string;
  strGenre: string;
  strMood: string;
  strWebsite: string;
  strFacebook: string;
  strTwitter: string;
  strBiographyEN: string;
  strBiographyDE: string;
  strBiographyFR: string;
  strBiographyCN: string;
  strBiographyIT: string;
  strBiographyJP: string;
  strBiographyRU: string;
  strBiographyES: string;
  strBiographyPT: string;
  strBiographySE: string;
  strBiographyNL: string;
  strBiographyHU: string;
  strBiographyNO: string;
  strBiographyIL: string;
  strBiographyPL: string;
  strGender: string;
  intMembers: string;
  intFormedYear: string;
  intBornYear: string;
  intDiedYear: string;
  strDisbanded: string;
  strCountry: string;
  strCountryCode: string;
  strArtistThumb: string;
  strArtistLogo: string;
  strArtistCutout: string;
  strArtistClearart: string;
  strArtistWideThumb: string;
  strArtistFanart: string;
  strArtistFanart2: string;
  strArtistFanart3: string;
  strArtistFanart4: string;
  strArtistBanner: string;
  strMusicBrainzID: string;
  strISNIcode: string;
  strLastFMChart: string;
  intCharted: string;
  strLocked: string;
}

export interface AudioDBResponse<T> {
  track?: T[];
  album?: T[];
  artist?: T[];
}

class AudioDBService {
  private apiKey: string;
  private baseUrl = 'https://theaudiodb.com/api/v1/json';

  constructor() {
    this.apiKey = process.env.NEXT_PUBLIC_AUDIODB_API_KEY || '';
    if (!this.apiKey || this.apiKey === 'your_audiodb_api_key_here') {
      console.warn('AudioDB API key not found. Please add NEXT_PUBLIC_AUDIODB_API_KEY to your .env.local file');
    }
  }

  private async makeRequest<T>(endpoint: string): Promise<AudioDBResponse<T>> {
    if (!this.apiKey || this.apiKey === 'your_audiodb_api_key_here') {
      throw new Error('AudioDB API key not configured');
    }

    const url = `${this.baseUrl}/${this.apiKey}/${endpoint}`;
    
    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`AudioDB API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('AudioDB API request failed:', error);
      throw error;
    }
  }

  // Search for tracks by name
  async searchTracks(trackName: string): Promise<AudioDBTrack[]> {
    try {
      const data = await this.makeRequest<AudioDBTrack>(`searchtrack.php?s=${encodeURIComponent(trackName)}`);
      return data.track || [];
    } catch (error) {
      console.error('Failed to search tracks:', error);
      return [];
    }
  }

  // Search for albums by name
  async searchAlbums(albumName: string): Promise<AudioDBAlbum[]> {
    try {
      const data = await this.makeRequest<AudioDBAlbum>(`searchalbum.php?s=${encodeURIComponent(albumName)}`);
      return data.album || [];
    } catch (error) {
      console.error('Failed to search albums:', error);
      return [];
    }
  }

  // Search for artists by name
  async searchArtists(artistName: string): Promise<AudioDBArtist[]> {
    try {
      const data = await this.makeRequest<AudioDBArtist>(`search.php?s=${encodeURIComponent(artistName)}`);
      return data.artist || [];
    } catch (error) {
      console.error('Failed to search artists:', error);
      return [];
    }
  }

  // Get tracks by mood (searches in track descriptions and genres)
  async getTracksByMood(mood: string): Promise<AudioDBTrack[]> {
    try {
      // Search for tracks and filter by mood-related keywords
      const tracks = await this.searchTracks(mood);
      
      // Also search for mood-related genres
      const moodGenres = this.getMoodGenres(mood);
      const genreTracks: AudioDBTrack[] = [];
      
      for (const genre of moodGenres) {
        const genreResults = await this.searchTracks(genre);
        genreTracks.push(...genreResults);
      }
      
      // Combine and deduplicate results
      const allTracks = [...tracks, ...genreTracks];
      const uniqueTracks = allTracks.filter((track, index, self) => 
        index === self.findIndex(t => t.idTrack === track.idTrack)
      );
      
      return uniqueTracks.slice(0, 12); // Limit to 12 results
    } catch (error) {
      console.error('Failed to get tracks by mood:', error);
      return [];
    }
  }

  // Get mood-related genres based on input
  private getMoodGenres(mood: string): string[] {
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

  // Get track details by ID
  async getTrackById(trackId: string): Promise<AudioDBTrack | null> {
    try {
      const data = await this.makeRequest<AudioDBTrack>(`track.php?h=${trackId}`);
      return data.track?.[0] || null;
    } catch (error) {
      console.error('Failed to get track by ID:', error);
      return null;
    }
  }

  // Get album details by ID
  async getAlbumById(albumId: string): Promise<AudioDBAlbum | null> {
    try {
      const data = await this.makeRequest<AudioDBAlbum>(`album.php?m=${albumId}`);
      return data.album?.[0] || null;
    } catch (error) {
      console.error('Failed to get album by ID:', error);
      return null;
    }
  }

  // Get artist details by ID
  async getArtistById(artistId: string): Promise<AudioDBArtist | null> {
    try {
      const data = await this.makeRequest<AudioDBArtist>(`artist.php?i=${artistId}`);
      return data.artist?.[0] || null;
    } catch (error) {
      console.error('Failed to get artist by ID:', error);
      return null;
    }
  }

  // Get popular tracks by artist
  async getPopularTracksByArtist(artistId: string): Promise<AudioDBTrack[]> {
    try {
      const data = await this.makeRequest<AudioDBTrack>(`track.php?i=${artistId}`);
      return data.track || [];
    } catch (error) {
      console.error('Failed to get popular tracks by artist:', error);
      return [];
    }
  }

  // Get album tracks
  async getAlbumTracks(albumId: string): Promise<AudioDBTrack[]> {
    try {
      const data = await this.makeRequest<AudioDBTrack>(`track.php?m=${albumId}`);
      return data.track || [];
    } catch (error) {
      console.error('Failed to get album tracks:', error);
      return [];
    }
  }
}

// Export a singleton instance
export const audioDBService = new AudioDBService();
export default audioDBService;
