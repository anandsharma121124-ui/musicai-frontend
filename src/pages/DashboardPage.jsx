import { useEffect, useState } from 'react';
import { dashboardAPI, recommendationAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePlayer } from '../context/PlayerContext';
import SongCard from '../components/SongCard';
import ArtistCard from '../components/ArtistCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const { play, setQueue } = usePlayer();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [dashRes, recRes] = await Promise.all([
          dashboardAPI.getDashboardData(),
          recommendationAPI.getRecommendationsForUser(20),
        ]);

        setDashboardData(dashRes.data.data);
        setRecommendations(recRes.data.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated, navigate]);

  const handlePlaySong = (song, songs) => {
    setQueue(songs);
    play(song, songs);
  };

  if (loading) {
    return (
      <div className="p-8">
        <SkeletonLoader count={10} variant="song" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-hover p-8 text-black rounded-lg m-8">
        <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.username}!</h1>
        <p className="text-lg opacity-90">Continue your music discovery journey</p>
      </div>

      {/* Recently Played */}
      {dashboardData?.recentlyPlayed && dashboardData.recentlyPlayed.length > 0 && (
        <section className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Recently Played</h2>
            <button
              onClick={() => navigate('/library')}
              className="flex items-center gap-2 text-primary hover:text-hover transition"
            >
              See all <ArrowRight size={20} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {dashboardData.recentlyPlayed.slice(0, 5).map((song) => (
              <SongCard
                key={song._id}
                song={song}
                onClick={() =>
                  handlePlaySong(song, dashboardData.recentlyPlayed)
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Recommended For You */}
      {recommendations && recommendations.length > 0 && (
        <section className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Recommended For You</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {recommendations.slice(0, 10).map((song) => (
              <SongCard
                key={song._id}
                song={song}
                onClick={() =>
                  handlePlaySong(song, recommendations)
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Liked Songs */}
      {dashboardData?.likedSongs && dashboardData.likedSongs.length > 0 && (
        <section className="p-8">
          <h2 className="text-2xl font-bold mb-6">Your Liked Songs</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {dashboardData.likedSongs.slice(0, 10).map((song) => (
              <SongCard
                key={song._id}
                song={song}
                onClick={() =>
                  handlePlaySong(song, dashboardData.likedSongs)
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Your Playlists */}
      {dashboardData?.playlists && dashboardData.playlists.length > 0 && (
        <section className="p-8">
          <h2 className="text-2xl font-bold mb-6">Your Playlists</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {dashboardData.playlists.map((playlist) => (
              <div
                key={playlist._id}
                onClick={() => navigate(`/playlist/${playlist._id}`)}
                className="bg-surface rounded-lg p-4 hover:bg-gray-700 transition cursor-pointer"
              >
                <img
                  src={playlist.cover}
                  alt={playlist.name}
                  className="w-full aspect-square object-cover rounded mb-3"
                />
                <h3 className="text-white font-semibold truncate">{playlist.name}</h3>
                <p className="text-gray-400 text-sm">{playlist.songs.length} songs</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
