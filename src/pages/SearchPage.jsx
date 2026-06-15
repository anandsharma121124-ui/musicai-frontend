import { useState, useEffect } from 'react';
import { searchAPI } from '../services/api';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { usePlayer } from '../context/PlayerContext';
import SongCard from '../components/SongCard';
import ArtistCard from '../components/ArtistCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { Search } from 'lucide-react';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();
  const { play, setQueue } = usePlayer();

  useEffect(() => {
    if (query.length < 2) {
      setResults(null);
      setSuggestions([]);
      return;
    }

    const delaySearch = setTimeout(() => {
      performSearch();
      fetchSuggestions();
    }, 300);

    return () => clearTimeout(delaySearch);
  }, [query]);

  const performSearch = async () => {
    try {
      setLoading(true);
      const response = await searchAPI.globalSearch(query, 50);
      setResults(response.data.data);
      setSearchParams({ q: query });
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSuggestions = async () => {
    try {
      const response = await searchAPI.getSearchSuggestions(query, 8);
      setSuggestions(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch suggestions:', error);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'song') {
      navigate(`/song/${suggestion.id}`);
    } else if (suggestion.type === 'artist') {
      navigate(`/artist/${suggestion.id}`);
    } else if (suggestion.type === 'album') {
      navigate(`/album/${suggestion.id}`);
    }
  };

  const handlePlaySong = (song, songs) => {
    setQueue(songs);
    play(song, songs);
  };

  return (
    <div className="min-h-screen bg-dark p-8">
      {/* Search Box */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="Search for songs, artists, albums..."
            className="w-full bg-surface border border-gray-700 rounded-full pl-12 pr-6 py-3 text-white placeholder-gray-500 focus:border-primary focus:outline-none transition"
          />

          {/* Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full mt-2 w-full bg-surface border border-gray-700 rounded-lg shadow-lg p-2 z-50">
              {suggestions.map((suggestion) => (
                <button
                  key={`${suggestion.type}-${suggestion.id}`}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full text-left px-4 py-2 hover:bg-gray-700 rounded transition text-sm"
                >
                  <span className="capitalize text-primary text-xs mr-2">
                    [{suggestion.type}]
                  </span>
                  {suggestion.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {loading && <SkeletonLoader count={12} variant="song" />}

      {results && (
        <div>
          {/* Songs Results */}
          {results.songs && results.songs.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Songs</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {results.songs.map((song) => (
                  <SongCard
                    key={song._id}
                    song={song}
                    onClick={() => handlePlaySong(song, results.songs)}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Artists Results */}
          {results.artists && results.artists.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Artists</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {results.artists.map((artist) => (
                  <ArtistCard
                    key={artist._id}
                    artist={artist}
                    onClick={() => navigate(`/artist/${artist._id}`)}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Albums Results */}
          {results.albums && results.albums.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-6">Albums</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {results.albums.map((album) => (
                  <div
                    key={album._id}
                    onClick={() => navigate(`/album/${album._id}`)}
                    className="bg-surface rounded-lg overflow-hidden hover:bg-gray-700 transition cursor-pointer"
                  >
                    <img
                      src={album.cover}
                      alt={album.title}
                      className="w-full aspect-square object-cover"
                    />
                    <div className="p-3">
                      <h3 className="text-white font-semibold truncate">{album.title}</h3>
                      <p className="text-gray-400 text-sm truncate">
                        {album.artist?.name}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(!results.songs?.length &&
            !results.artists?.length &&
            !results.albums?.length) && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No results found for "{query}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
