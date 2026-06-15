import { useState } from 'react';

export default function ArtistCard({ artist, onClick }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className="bg-surface rounded-lg overflow-hidden hover:bg-gray-700 transition cursor-pointer group text-center"
    >
      <div className="relative overflow-hidden bg-gray-800">
        <img
          src={artist.image}
          alt={artist.name}
          className="w-full aspect-square object-cover group-hover:scale-105 transition"
        />
        {isHovered && (
          <button className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-primary text-black rounded-full p-4 hover:bg-hover transition">▶</div>
          </button>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-white font-semibold truncate">{artist.name}</h3>
        <p className="text-gray-400 text-sm">
          {artist.followerCount} {artist.followerCount === 1 ? 'follower' : 'followers'}
        </p>
      </div>
    </div>
  );
}
