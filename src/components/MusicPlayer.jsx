import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Download } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { useEffect, useRef } from 'react';

export default function MusicPlayer() {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    isRepeat,
    isShuffle,
    pause,
    resume,
    playNext,
    playPrevious,
    setCurrentTime,
    setDuration,
    setVolume,
    toggleRepeat,
    toggleShuffle,
  } = usePlayer();

  const audioRef = useRef(null);

  // Handle play/pause
  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play();
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // Update current time
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      playNext();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [playNext, setCurrentTime, setDuration]);

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleProgressChange = (e) => {
    const newTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
    setCurrentTime(newTime);
  };

  const formatTime = (time) => {
    if (!time || !Number.isFinite(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!currentSong) {
    return (
      <div className="bg-surface border-t border-gray-700 p-4">
        <div className="text-center text-gray-400">
          <p>No song playing</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface border-t border-gray-700">
      <audio ref={audioRef} src={currentSong.audioUrl} crossOrigin="anonymous" />

      {/* Song Info */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center gap-4 max-w-full">
          <img
            src={currentSong.coverUrl}
            alt={currentSong.title}
            className="w-16 h-16 rounded object-cover"
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold truncate">{currentSong.title}</h3>
            <p className="text-gray-400 text-sm truncate">
              {currentSong.artist?.name || 'Unknown Artist'}
            </p>
          </div>
          <button className="text-gray-400 hover:text-white transition">
            <Download size={20} />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-4 py-3">
        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleProgressChange}
          className="w-full h-1 bg-gray-700 rounded cursor-pointer appearance-none accent-primary"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 px-4 py-4">
        <button
          onClick={toggleShuffle}
          className={`transition ${isShuffle ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
        >
          <Shuffle size={20} />
        </button>

        <button
          onClick={playPrevious}
          className="text-gray-400 hover:text-white transition"
        >
          <SkipBack size={24} />
        </button>

        <button
          onClick={isPlaying ? pause : resume}
          className="bg-primary text-black rounded-full p-3 hover:bg-hover transition"
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
        </button>

        <button
          onClick={playNext}
          className="text-gray-400 hover:text-white transition"
        >
          <SkipForward size={24} />
        </button>

        <button
          onClick={toggleRepeat}
          className={`transition ${isRepeat ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
        >
          <Repeat size={20} />
        </button>

        <div className="flex items-center gap-2 ml-4">
          <Volume2 size={20} className="text-gray-400" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-24 h-1 bg-gray-700 rounded cursor-pointer appearance-none accent-primary"
          />
        </div>
      </div>
    </div>
  );
}
