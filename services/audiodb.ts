// Discogs API Service
// Documentation: https://www.discogs.com/developers/

export interface DiscogsRelease {
  id: number;
  title: string;
  year: number;
  resource_url: string;
  uri: string;
  artists: Array<{
    name: string;
    anv: string;
    join: string;
    role: string;
    tracks: string;
    id: number;
    resource_url: string;
  }>;
  artists_sort: string;
  labels: Array<{
    name: string;
    entity_type: string;
    entity_type_name: string;
    id: number;
    resource_url: string;
  }>;
  series: any[];
  companies: any[];
  formats: Array<{
    name: string;
    qty: string;
    text: string;
    descriptions: string[];
  }>;
  data_quality: string;
  community: {
    want: number;
    have: number;
  };
  format_quantity: number;
  date_added: string;
  date_changed: string;
  num_for_sale: number;
  lowest_price: number;
  master_id: number;
  master_url: string;
  country: string;
  released: string;
  notes: string;
  released_formatted: string;
  identifiers: Array<{
    type: string;
    value: string;
    description: string;
  }>;
  videos: Array<{
    uri: string;
    title: string;
    description: string;
    duration: number;
    embed: boolean;
  }>;
  genres: string[];
  styles: string[];
  tracklist: Array<{
    position: string;
    type_: string;
    title: string;
    duration: string;
  }>;
  extraartists: Array<{
    name: string;
    anv: string;
    join: string;
    role: string;
    tracks: string;
    id: number;
    resource_url: string;
  }>;
  thumb: string;
  cover_image: string;
  images: Array<{
    type: string;
    uri: string;
    resource_url: string;
    uri150: string;
    width: number;
    height: number;
  }>;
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

export interface DiscogsSearchResponse {
  pagination: {
    page: number;
    pages: number;
    per_page: number;
    items: number;
    urls: {
      first: string;
      prev: string;
      next: string;
      last: string;
    };
  };
  results: DiscogsRelease[];
}

export interface AudioDBResponse<T> {
  track?: T[];
  album?: T[];
  artist?: T[];
}

class DiscogsService {
  private userToken: string;
  private baseUrl = 'https://api.discogs.com';
  private userAgent = 'Funkzilla/1.0';

  constructor() {
    this.userToken = process.env.DISCOGS_USER_TOKEN || '';
    if (!this.userToken) {
      console.warn('Discogs API token not found. Please add DISCOGS_USER_TOKEN to your .env.local file');
    }
  }

  private async makeRequest<T>(endpoint: string): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const headers: HeadersInit = {
      'User-Agent': this.userAgent,
    };

    if (this.userToken) {
      headers['Authorization'] = `Discogs token=${this.userToken}`;
    }
    
    try {
      const response = await fetch(url, { headers });
      
      if (!response.ok) {
        throw new Error(`Discogs API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Discogs API request failed:', error);
      throw error;
    }
  }

  // Search for releases by query
  async searchReleases(query: string, type: string = 'release'): Promise<DiscogsRelease[]> {
    try {
      const params = new URLSearchParams({
        q: query,
        type: type,
        per_page: '25'
      });
      
      const data = await this.makeRequest<DiscogsSearchResponse>(`/database/search?${params}`);
      return data.results || [];
    } catch (error) {
      console.error('Failed to search releases:', error);
      return [];
    }
  }

  // Search for releases by genre
  async searchReleasesByGenre(genre: string): Promise<DiscogsRelease[]> {
    try {
      const params = new URLSearchParams({
        genre: genre,
        type: 'release',
        per_page: '25'
      });
      
      const data = await this.makeRequest<DiscogsSearchResponse>(`/database/search?${params}`);
      return data.results || [];
    } catch (error) {
      console.error('Failed to search releases by genre:', error);
      return [];
    }
  }

  // Get release details by ID
  async getReleaseById(releaseId: number): Promise<DiscogsRelease | null> {
    try {
      const data = await this.makeRequest<DiscogsRelease>(`/releases/${releaseId}`);
      return data;
    } catch (error) {
      console.error('Failed to get release by ID:', error);
      return null;
    }
  }

  // Get releases by mood (searches in genres and styles)
  async getReleasesByMood(mood: string): Promise<DiscogsRelease[]> {
    try {
      // First try searching for the mood directly
      let releases = await this.searchReleases(mood);
      
      // If no results, try searching for mood-related genres
      if (releases.length === 0) {
        const moodGenres = this.getMoodGenres(mood);
        const genreReleases: DiscogsRelease[] = [];
        
        for (const genre of moodGenres.slice(0, 3)) { // Limit to 3 genre searches
          const genreResults = await this.searchReleasesByGenre(genre);
          genreReleases.push(...genreResults.slice(0, 4)); // Limit to 4 releases per genre
        }
        
        releases = genreReleases;
      }
      
      // If still no results, try some popular mood-related search terms
      if (releases.length === 0) {
        const fallbackTerms = this.getFallbackSearchTerms(mood);
        for (const term of fallbackTerms.slice(0, 2)) {
          const termResults = await this.searchReleases(term);
          releases.push(...termResults.slice(0, 6)); // Limit to 6 releases per term
          if (releases.length >= 12) break;
        }
      }
      
      // Deduplicate results
      const uniqueReleases = releases.filter((release, index, self) => 
        index === self.findIndex(r => r.id === release.id)
      );
      
      return uniqueReleases.slice(0, 12); // Limit to 12 results
    } catch (error) {
      console.error('Failed to get releases by mood:', error);
      return [];
    }
  }

  // Get mood-related genres based on input (Discogs genres)
  private getMoodGenres(mood: string): string[] {
    const moodToGenres: { [key: string]: string[] } = {
      'happy': ['Pop', 'Dance', 'Reggae', 'Ska', 'Funk', 'Disco', 'Soul'],
      'sad': ['Blues', 'Country', 'Folk', 'Indie', 'Alternative', 'Singer-Songwriter'],
      'energetic': ['Rock', 'Metal', 'Punk', 'Electronic', 'Techno', 'House', 'Hardcore'],
      'relaxed': ['Jazz', 'Ambient', 'Chillout', 'Lounge', 'Classical', 'New Age', 'Downtempo'],
      'romantic': ['R&B', 'Soul', 'Ballad', 'Soft Rock', 'Acoustic', 'Smooth Jazz'],
      'nostalgic': ['Classic Rock', 'Oldies', 'Vintage', 'Retro', 'Psychedelic Rock'],
      'angry': ['Metal', 'Punk', 'Hardcore', 'Grunge', 'Thrash Metal'],
      'peaceful': ['Ambient', 'Meditation', 'New Age', 'Classical', 'Minimal'],
      'party': ['Dance', 'House', 'EDM', 'Pop', 'Funk', 'Disco', 'Techno'],
      'melancholy': ['Indie', 'Alternative', 'Folk', 'Singer-Songwriter', 'Slowcore']
    };

    const lowerMood = mood.toLowerCase();
    return moodToGenres[lowerMood] || [mood];
  }

  // Get fallback search terms for when direct mood search fails
  private getFallbackSearchTerms(mood: string): string[] {
    const moodToTerms: { [key: string]: string[] } = {
      'happy': ['love', 'smile', 'sunshine', 'celebration'],
      'sad': ['heartbreak', 'tears', 'lonely', 'blue'],
      'energetic': ['power', 'strong', 'fire', 'energy'],
      'relaxed': ['peace', 'calm', 'serene', 'tranquil'],
      'romantic': ['love', 'heart', 'kiss', 'together'],
      'nostalgic': ['memory', 'yesterday', 'old', 'remember'],
      'angry': ['rage', 'fury', 'mad', 'storm'],
      'peaceful': ['zen', 'meditation', 'quiet', 'still'],
      'party': ['celebration', 'fun', 'dance', 'night'],
      'melancholy': ['dream', 'wistful', 'bittersweet', 'longing']
    };

    const lowerMood = mood.toLowerCase();
    return moodToTerms[lowerMood] || ['music', 'song'];
  }

}

// Export a singleton instance
export const discogsService = new DiscogsService();
export default discogsService;
