import { createContext, useContext, useState, useCallback } from 'react';

const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const [currentSong, setCurrentSong] = useState(null);
  const [queue, setQueue] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);

  const play = useCallback((song, newQueue = null) => {
    setCurrentSong(song);
    if (newQueue) {
      setQueue(newQueue);
    }
    setIsPlaying(true);
    setCurrentTime(0);
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const resume = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const playNext = useCallback(() => {
    const currentIndex = queue.findIndex((song) => song._id === currentSong?._id);
    const nextIndex = (currentIndex + 1) % queue.length;
    setCurrentSong(queue[nextIndex]);
    setCurrentTime(0);
  }, [currentSong, queue]);

  const playPrevious = useCallback(() => {
    const currentIndex = queue.findIndex((song) => song._id === currentSong?._id);
    const prevIndex = currentIndex === 0 ? queue.length - 1 : currentIndex - 1;
    setCurrentSong(queue[prevIndex]);
    setCurrentTime(0);
  }, [currentSong, queue]);

  const setQueue_fn = useCallback((songs) => {
    setQueue(songs);
  }, []);

  const toggleRepeat = useCallback(() => {
    setIsRepeat(!isRepeat);
  }, [isRepeat]);

  const toggleShuffle = useCallback(() => {
    setIsShuffle(!isShuffle);
  }, [isShuffle]);

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        queue,
        isPlaying,
        currentTime,
        duration,
        volume,
        isRepeat,
        isShuffle,
        play,
        pause,
        resume,
        playNext,
        playPrevious,
        setQueue: setQueue_fn,
        setCurrentTime,
        setDuration,
        setVolume,
        toggleRepeat,
        toggleShuffle,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within PlayerProvider');
  }
  return context;
};
