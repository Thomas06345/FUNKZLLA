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
    // Debug environment variables
    console.log('All env vars:', Object.keys(process.env).filter(key => key.includes('DISCOGS')));
    console.log('DISCOGS_API_TOKEN:', process.env.DISCOGS_API_TOKEN);
    console.log('NODE_ENV:', process.env.NODE_ENV);
    
    this.userToken = process.env.DISCOGS_API_TOKEN || '';
    
    // If still no token, try fallback
    if (!this.userToken) {
      this.userToken = 'KfmjEjERggvUlWbGnjUcrACDzmiSNKRgHMLUZqpz';
      console.log('Using fallback token');
    }
    
    console.log('Discogs API token loaded:', this.userToken ? 'Yes (length: ' + this.userToken.length + ')' : 'No');
  }

  private async makeRequest<T>(endpoint: string): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const headers: HeadersInit = {
      'User-Agent': this.userAgent,
    };

    if (this.userToken) {
      headers['Authorization'] = `Discogs token=${this.userToken}`;
    }
    
    console.log(`Making request to: ${url}`);
    console.log(`Headers:`, headers);
    
    try {
      const response = await fetch(url, { headers });
      
      console.log(`Response status: ${response.status} ${response.statusText}`);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`API Error Response:`, errorText);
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
      console.log(`Searching Discogs for mood: ${mood}`);
      
      // Start with genre-based search since direct mood search rarely works
      const moodGenres = this.getMoodGenres(mood);
      const genreReleases: DiscogsRelease[] = [];
      
      console.log(`Trying genres: ${moodGenres.slice(0, 3).join(', ')}`);
      
      for (const genre of moodGenres.slice(0, 2)) { // Limit to 2 genre searches for efficiency
        try {
          const genreResults = await this.searchReleasesByGenre(genre);
          console.log(`Found ${genreResults.length} releases for genre: ${genre}`);
          genreReleases.push(...genreResults.slice(0, 2)); // Limit to 2 releases per genre
        } catch (error) {
          console.error(`Error searching genre ${genre}:`, error);
        }
      }
      
      // If no genre results, try some popular mood-related search terms
      if (genreReleases.length === 0) {
        console.log('No genre results, trying fallback terms...');
        const fallbackTerms = this.getFallbackSearchTerms(mood);
        
        for (const term of fallbackTerms.slice(0, 2)) {
          try {
            const termResults = await this.searchReleases(term);
            console.log(`Found ${termResults.length} releases for term: ${term}`);
            genreReleases.push(...termResults.slice(0, 2)); // Limit to 2 releases per term
            if (genreReleases.length >= 3) break; // Stop when we have enough results
          } catch (error) {
            console.error(`Error searching term ${term}:`, error);
          }
        }
      }
      
      // Deduplicate results
      const uniqueReleases = genreReleases.filter((release, index, self) => 
        index === self.findIndex(r => r.id === release.id)
      );
      
      console.log(`Total unique releases found: ${uniqueReleases.length}`);
      return uniqueReleases.slice(0, 3); // Limit to 3 results
    } catch (error) {
      console.error('Failed to get releases by mood:', error);
      return [];
    }
  }

  // Get mood-related genres based on input (Discogs genres)
  private getMoodGenres(mood: string): string[] {
    const moodToGenres: { [key: string]: string[] } = {
      'happy': ['Pop', 'Dance', 'Reggae', 'Ska', 'Funk', 'Disco', 'Soul', 'Motown'],
      'sad': ['Blues', 'Country', 'Folk', 'Indie', 'Alternative', 'Singer-Songwriter', 'Emo'],
      'energetic': ['Rock', 'Metal', 'Punk', 'Electronic', 'Techno', 'House', 'Hardcore', 'Progressive Rock'],
      'relaxed': ['Jazz', 'Ambient', 'Chillout', 'Lounge', 'Classical', 'New Age', 'Downtempo', 'Smooth Jazz'],
      'romantic': ['R&B', 'Soul', 'Ballad', 'Soft Rock', 'Acoustic', 'Smooth Jazz', 'Pop Ballad'],
      'nostalgic': ['Classic Rock', 'Oldies', 'Vintage', 'Retro', 'Psychedelic Rock', 'Progressive Rock'],
      'angry': ['Metal', 'Punk', 'Hardcore', 'Grunge', 'Thrash Metal', 'Death Metal'],
      'peaceful': ['Ambient', 'Meditation', 'New Age', 'Classical', 'Minimal', 'Drone'],
      'party': ['Dance', 'House', 'EDM', 'Pop', 'Funk', 'Disco', 'Techno', 'Trance'],
      'melancholy': ['Indie', 'Alternative', 'Folk', 'Singer-Songwriter', 'Slowcore', 'Post-Rock'],
      'excited': ['Rock', 'Pop', 'Electronic', 'Dance', 'House', 'Techno'],
      'calm': ['Ambient', 'Classical', 'Jazz', 'New Age', 'Lounge', 'Chillout'],
      'motivated': ['Rock', 'Metal', 'Electronic', 'Pop', 'Hip Hop', 'Rap'],
      'lonely': ['Blues', 'Folk', 'Indie', 'Alternative', 'Singer-Songwriter', 'Emo'],
      'confident': ['Rock', 'Hip Hop', 'Rap', 'Pop', 'Electronic', 'Funk'],
      'dreamy': ['Ambient', 'Dream Pop', 'Shoegaze', 'Indie', 'Alternative', 'New Age'],
      'aggressive': ['Metal', 'Punk', 'Hardcore', 'Thrash Metal', 'Death Metal', 'Grindcore'],
      'chill': ['Chillout', 'Downtempo', 'Lounge', 'Ambient', 'Jazz', 'Smooth Jazz'],
      'upbeat': ['Pop', 'Dance', 'Funk', 'Disco', 'Ska', 'Reggae', 'Motown'],
      'mellow': ['Jazz', 'Blues', 'Folk', 'Acoustic', 'Smooth Jazz', 'Lounge']
    };

    const lowerMood = mood.toLowerCase();
    
    // Check for exact matches first
    if (moodToGenres[lowerMood]) {
      return moodToGenres[lowerMood];
    }
    
    // Check for partial matches and synonyms
    for (const [key, genres] of Object.entries(moodToGenres)) {
      if (lowerMood.includes(key) || key.includes(lowerMood)) {
        return genres;
      }
    }
    
    // Check for common mood keywords
    if (lowerMood.includes('joy') || lowerMood.includes('cheer') || lowerMood.includes('upbeat') || lowerMood.includes('excited')) {
      return moodToGenres['happy'];
    }
    if (lowerMood.includes('down') || lowerMood.includes('blue') || lowerMood.includes('melancholy') || lowerMood.includes('lonely')) {
      return moodToGenres['sad'];
    }
    if (lowerMood.includes('pump') || lowerMood.includes('energy') || lowerMood.includes('intense') || lowerMood.includes('motivated')) {
      return moodToGenres['energetic'];
    }
    if (lowerMood.includes('calm') || lowerMood.includes('peace') || lowerMood.includes('chill') || lowerMood.includes('mellow')) {
      return moodToGenres['relaxed'];
    }
    if (lowerMood.includes('love') || lowerMood.includes('romantic') || lowerMood.includes('heart')) {
      return moodToGenres['romantic'];
    }
    if (lowerMood.includes('memory') || lowerMood.includes('yesterday') || lowerMood.includes('old') || lowerMood.includes('remember')) {
      return moodToGenres['nostalgic'];
    }
    if (lowerMood.includes('rage') || lowerMood.includes('fury') || lowerMood.includes('mad') || lowerMood.includes('angry')) {
      return moodToGenres['angry'];
    }
    if (lowerMood.includes('zen') || lowerMood.includes('meditation') || lowerMood.includes('quiet') || lowerMood.includes('still')) {
      return moodToGenres['peaceful'];
    }
    if (lowerMood.includes('celebration') || lowerMood.includes('fun') || lowerMood.includes('dance') || lowerMood.includes('night')) {
      return moodToGenres['party'];
    }
    
    // Default to pop for unknown moods
    return ['Pop', 'Rock', 'Electronic'];
  }

  // Get fallback search terms for when direct mood search fails
  private getFallbackSearchTerms(mood: string): string[] {
    const moodToTerms: { [key: string]: string[] } = {
      'happy': ['Pharrell Williams', 'Happy', 'Good Vibrations', 'Walking on Sunshine', 'Uptown Funk'],
      'sad': ['Adele', 'Hello', 'Someone Like You', 'Tears in Heaven', 'Mad World'],
      'energetic': ['AC/DC', 'Thunderstruck', 'Eye of the Tiger', 'We Will Rock You', 'Survivor'],
      'relaxed': ['Miles Davis', 'Kind of Blue', 'Weightless', 'Clair de Lune', 'Marconi Union'],
      'romantic': ['Ed Sheeran', 'Perfect', 'All of Me', 'Thinking Out Loud', 'John Legend'],
      'nostalgic': ['The Beatles', 'Yesterday', 'Hotel California', 'Bohemian Rhapsody', 'Pink Floyd'],
      'angry': ['Metallica', 'Enter Sandman', 'Rage Against the Machine', 'Killing in the Name', 'System of a Down'],
      'peaceful': ['Enya', 'Orinoco Flow', 'Weightless', 'Meditation', 'Ludovico Einaudi'],
      'party': ['Daft Punk', 'Get Lucky', 'Uptown Funk', 'I Gotta Feeling', 'Bruno Mars'],
      'melancholy': ['Radiohead', 'Creep', 'Mad World', 'The Sound of Silence', 'Simon & Garfunkel'],
      'excited': ['Queen', 'Don\'t Stop Me Now', 'I Want It All', 'We Are the Champions'],
      'calm': ['Enya', 'Only Time', 'Orinoco Flow', 'Watermark', 'Shepherd Moons'],
      'motivated': ['Survivor', 'Eye of the Tiger', 'Rocky', 'Training Montage', 'Gonna Fly Now'],
      'lonely': ['Johnny Cash', 'Hurt', 'The Sound of Silence', 'Mad World', 'Gary Jules'],
      'confident': ['Queen', 'We Will Rock You', 'We Are the Champions', 'Don\'t Stop Me Now'],
      'dreamy': ['Radiohead', 'Paranoid Android', 'OK Computer', 'Kid A', 'In Rainbows'],
      'aggressive': ['Metallica', 'Master of Puppets', 'Enter Sandman', 'One', 'Nothing Else Matters'],
      'chill': ['Miles Davis', 'Kind of Blue', 'So What', 'Blue in Green', 'All Blues'],
      'upbeat': ['Bruno Mars', 'Uptown Funk', '24K Magic', 'That\'s What I Like', 'Treasure'],
      'mellow': ['Norah Jones', 'Come Away With Me', 'Don\'t Know Why', 'Sunrise', 'Turn Me On']
    };

    const lowerMood = mood.toLowerCase();
    
    // Check for exact matches first
    if (moodToTerms[lowerMood]) {
      return moodToTerms[lowerMood];
    }
    
    // Check for partial matches and synonyms
    for (const [key, terms] of Object.entries(moodToTerms)) {
      if (lowerMood.includes(key) || key.includes(lowerMood)) {
        return terms;
      }
    }
    
    // Check for common mood keywords
    if (lowerMood.includes('joy') || lowerMood.includes('cheer') || lowerMood.includes('upbeat') || lowerMood.includes('excited')) {
      return moodToTerms['happy'];
    }
    if (lowerMood.includes('down') || lowerMood.includes('blue') || lowerMood.includes('melancholy') || lowerMood.includes('lonely')) {
      return moodToTerms['sad'];
    }
    if (lowerMood.includes('pump') || lowerMood.includes('energy') || lowerMood.includes('intense') || lowerMood.includes('motivated')) {
      return moodToTerms['energetic'];
    }
    if (lowerMood.includes('calm') || lowerMood.includes('peace') || lowerMood.includes('chill') || lowerMood.includes('mellow')) {
      return moodToTerms['relaxed'];
    }
    if (lowerMood.includes('love') || lowerMood.includes('romantic') || lowerMood.includes('heart')) {
      return moodToTerms['romantic'];
    }
    if (lowerMood.includes('memory') || lowerMood.includes('yesterday') || lowerMood.includes('old') || lowerMood.includes('remember')) {
      return moodToTerms['nostalgic'];
    }
    if (lowerMood.includes('rage') || lowerMood.includes('fury') || lowerMood.includes('mad') || lowerMood.includes('angry')) {
      return moodToTerms['angry'];
    }
    if (lowerMood.includes('zen') || lowerMood.includes('meditation') || lowerMood.includes('quiet') || lowerMood.includes('still')) {
      return moodToTerms['peaceful'];
    }
    if (lowerMood.includes('celebration') || lowerMood.includes('fun') || lowerMood.includes('dance') || lowerMood.includes('night')) {
      return moodToTerms['party'];
    }
    
    // Default fallback for unknown moods
    return ['The Beatles', 'Pink Floyd', 'Queen', 'Led Zeppelin', 'Radiohead'];
  }

}

// Export a singleton instance
export const discogsService = new DiscogsService();
export default discogsService;
