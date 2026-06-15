# MusicAI Frontend

Modern, responsive React-based frontend for the AI Music Recommendation Platform, built with Vite, React Router, and Tailwind CSS.

## Features

- ✅ Modern Spotify-like UI with dark theme
- ✅ Responsive design (Mobile, Tablet, Desktop)
- ✅ Advanced music player with queue management
- ✅ Real-time search with suggestions
- ✅ User authentication & profile management
- ✅ Playlist creation and management
- ✅ AI-powered recommendations
- ✅ Listening history tracking
- ✅ Smooth animations & transitions
- ✅ Skeleton loaders for better UX

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite 4
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **State Management**: Context API + Custom Hooks

## Installation

### Prerequisites

- Node.js v16+
- npm or yarn

### Setup Steps

1. **Navigate to frontend directory**
   ```bash
   cd musicai-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment**
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_APP_NAME=MusicAI
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Application runs on** `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.jsx      # Navigation header
│   ├── MusicPlayer.jsx # Audio player with controls
│   ├── SongCard.jsx    # Song display card
│   ├── ArtistCard.jsx  # Artist display card
│   └── SkeletonLoader.jsx # Loading placeholders
├── pages/              # Page components
│   ├── LoginPage.jsx
│   ├── DashboardPage.jsx
│   └── SearchPage.jsx
├── context/            # React Context
│   ├── AuthContext.jsx # Authentication state
│   └── PlayerContext.jsx # Music player state
├── services/           # API calls
│   └── api.js         # Axios instance & API methods
├── layouts/           # Layout components
│   └── MainLayout.jsx # Main app layout
├── routes/            # Routing
│   └── AppRoutes.jsx  # Route definitions
├── utils/             # Utility functions
├── App.jsx            # Root component
└── main.jsx           # Entry point
```

## Key Components

### Header
Main navigation component with user menu and logout functionality.

```jsx
<Header />
```

### MusicPlayer
Full-featured audio player with:
- Play/Pause controls
- Next/Previous track navigation
- Progress seeking
- Volume control
- Repeat/Shuffle modes

```jsx
<MusicPlayer />
```

### SongCard
Displays individual songs in grid or list format.

```jsx
<SongCard song={song} onClick={handleClick} variant="grid" />
```

### ArtistCard
Displays artist information with follower count.

```jsx
<ArtistCard artist={artist} onClick={handleClick} />
```

## Context & Hooks

### useAuth()
Authentication context hook providing:
- User data
- Login/Register/Logout functions
- Authentication state

```jsx
const { user, login, logout, isAuthenticated } = useAuth();
```

### usePlayer()
Player context hook providing:
- Current song
- Queue management
- Playback controls
- Volume control

```jsx
const { currentSong, isPlaying, play, pause, playNext } = usePlayer();
```

## API Integration

All API calls go through centralized `services/api.js`:

```javascript
// Song APIs
await songAPI.getAllSongs({ page: 1, limit: 20 });
await songAPI.getTrendingSongs(10);
await songAPI.likeSong(songId);

// Artist APIs
await artistAPI.getAllArtists();
await artistAPI.followArtist(artistId);

// Playlist APIs
await playlistAPI.createPlaylist({ name, description });
await playlistAPI.addSongToPlaylist(playlistId, songId);

// Recommendations
await recommendationAPI.getRecommendationsForUser(20);
await recommendationAPI.getDiscoverNewMusic(20);
```

## Responsive Design

- **Mobile**: Optimized for screens < 768px
- **Tablet**: Optimized for screens 768px - 1024px
- **Desktop**: Full experience on screens > 1024px

## Styling

Uses Tailwind CSS with custom color scheme:

- **Primary**: `#1db954` (Spotify Green)
- **Hover**: `#1ed760` (Lighter Green)
- **Background**: `#0f0f0f` (Dark)
- **Surface**: `#1f1f1f` (Slightly lighter)

## Building for Production

```bash
npm run build
```

Creates optimized build in `dist/` directory.

## Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repo
   - Set environment variables
   - Click "Deploy"

3. **Environment Variables on Vercel**
   ```
   VITE_API_BASE_URL=https://your-backend.onrender.com/api
   VITE_APP_NAME=MusicAI
   ```

## Performance Optimizations

- ✅ Code splitting with React Router
- ✅ Lazy loading images
- ✅ Skeleton loaders for perceived performance
- ✅ Debounced search queries
- ✅ Request cancellation for outdated queries
- ✅ Efficient re-renders with Context API

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Tips

### Debug API Calls
Check Network tab in DevTools to inspect all API requests/responses.

### Local Storage
Auth tokens are stored in localStorage:
```javascript
const token = localStorage.getItem('token');
```

### Custom Hooks
Create reusable logic with custom hooks:
```javascript
const useFetch = (url) => {
  // Hook logic
};
```

## Troubleshooting

### CORS Errors
- Ensure backend is running on port 5000
- Check CORS_ORIGIN in backend .env includes frontend URL

### Auth Token Issues
- Clear localStorage: `localStorage.clear()`
- Login again to get new token

### API Timeout
- Check backend server status
- Verify API_BASE_URL is correct

## License

MIT

## Support

For issues, create a GitHub issue or contact the development team.
