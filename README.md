# FUNKZILLA 🎵

**Music for Every Mood** - A Next.js 13 app with a funky neon record-store vibe!

## Features

- 🎨 **Funky Neon Design** - Dark background with bright cyan, pink, and purple accents
- 🏠 **Landing Page** - Hero banner with testimonials and "Enter the Record Store" button
- 🎵 **Mood Chat** - Search for music based on your mood using Discogs API
- 🎧 **Audio Player** - Background jazz music that plays in a loop
- 📱 **Responsive Design** - Works great on desktop and mobile
- 🎯 **YouTube Integration** - Direct links to find songs on YouTube

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd funkzilla
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables (optional):
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_DISCOGS_KEY=your_discogs_key_here
NEXT_PUBLIC_DISCOGS_SECRET=your_discogs_secret_here
```

4. Add your jazz background music:
Replace `public/jazz-background.mp3` with an actual jazz MP3 file.

5. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app!

## API Setup

### Discogs API (Optional)

The app works with mock data by default, but you can set up the Discogs API for real music search:

1. Go to [Discogs Developers](https://www.discogs.com/settings/developers)
2. Create a new application
3. Copy your Consumer Key and Consumer Secret
4. Add them to your `.env.local` file as shown above

### Without API Keys

The app will use mock data with jazz artists like Miles Davis, John Coltrane, and Billie Holiday when no API keys are provided.

## Project Structure

```
funkzilla/
├── app/
│   ├── globals.css          # Global styles and Tailwind config
│   ├── layout.tsx           # Root layout with dark theme
│   ├── page.tsx             # Landing page with hero and testimonials
│   └── mood/
│       └── page.tsx         # Mood chat page with music search
├── components/
│   ├── Navbar.tsx           # Navigation component
│   └── AudioPlayer.tsx      # Background music player
└── public/
    ├── jazz-background.mp3  # Background jazz music (replace with real file)
    └── placeholder-album.jpg # Placeholder for album covers
```

## Customization

### Colors
The app uses a neon color scheme. You can customize colors in the Tailwind classes:
- Primary: `cyan-400` (bright cyan)
- Secondary: `pink-400` (bright pink) 
- Accent: `purple-400` (bright purple)
- Background: `black` and `gray-900`

### Adding New Pages
1. Create a new folder in `app/`
2. Add a `page.tsx` file
3. Import and use the `Navbar` and `AudioPlayer` components

### Styling
The app uses Tailwind CSS with custom utilities for:
- Scrollbar hiding (`.scrollbar-hide`)
- Text truncation (`.line-clamp-1`, `.line-clamp-2`)
- Gradient text effects
- Hover animations

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

This is a beginner-friendly project! Feel free to:
- Add new features
- Improve the design
- Fix bugs
- Add more music APIs
- Create new components

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you have questions or need help:
1. Check the code comments
2. Look at the component structure
3. Refer to Next.js and Tailwind documentation
4. Create an issue in the repository

---

**Made with ❤️ for music lovers** 🎵
