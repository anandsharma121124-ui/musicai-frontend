import { Grid, List } from 'lucide-react';
import { useState } from 'react';

export default function SongCard({ song, onClick, variant = 'grid' }) {
  const [isHovered, setIsHovered] = useState(false);

  if (variant === 'list') {
    return (
      <div
        onClick={onClick}
        className="flex items-center gap-4 p-3 bg-surface rounded hover:bg-gray-700 cursor-pointer transition group"
      >
        <img
          src={song.coverUrl}
          alt={song.title}
          className="w-12 h-12 rounded object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-medium truncate group-hover:text-primary transition">
            {song.title}
          </h3>
          <p className="text-gray-400 text-sm truncate">{song.artist?.name || 'Unknown Artist'}</p>
        </div>
        <span className="text-gray-400 text-sm">
          {Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}
        </span>
      </div>
    );
  }

  // Grid variant
  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className="bg-surface rounded-lg overflow-hidden hover:bg-gray-700 transition cursor-pointer group"
    >
      <div className="relative overflow-hidden bg-gray-800">
        <img
          src={song.coverUrl}
          alt={song.title}
          className="w-full aspect-square object-cover group-hover:scale-105 transition"
        />
        {isHovered && (
          <button className="absolute bottom-2 right-2 bg-primary text-black rounded-full p-3 hover:bg-hover transition transform hover:scale-110 shadow-lg">
            ▶
          </button>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-white font-semibold truncate">{song.title}</h3>
        <p className="text-gray-400 text-sm truncate">{song.artist?.name || 'Unknown Artist'}</p>
      </div>
    </div>
  );
}
