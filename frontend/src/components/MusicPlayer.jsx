import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Repeat, 
  Shuffle, 
  Volume2,
  VolumeX,
  Heart,
  PictureInPicture2,
  List
} from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';

const MusicPlayer = ({ 
  currentSong, 
  isPlaying, 
  onPlayPause, 
  onNext, 
  onPrev, 
  onToggleLike,
  isLiked 
}) => {
  const [volume, setVolume] = useState([75]);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const audioRef = useRef(null);

  // Mock duration for demo
  useEffect(() => {
    if (currentSong) {
      const mockDuration = 180; // 3 minutes
      setDuration(mockDuration);
      setCurrentTime(0);
    }
  }, [currentSong]);

  // Simulate playback progress
  useEffect(() => {
    let interval;
    if (isPlaying && currentSong) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            onNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSong, duration, onNext]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressChange = (value) => {
    setCurrentTime(value[0]);
  };

  const handleVolumeChange = (value) => {
    setVolume(value);
    setIsMuted(value[0] === 0);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  if (!currentSong) {
    return null;
  }

  return (
    <div className="bg-gray-900 border-t border-gray-800 px-4 py-3 flex items-center justify-between">
      {/* Current Song Info */}
      <div className="flex items-center space-x-3 min-w-0 w-1/4">
        <img 
          src={currentSong.cover} 
          alt={currentSong.title}
          className="w-14 h-14 rounded object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="text-white text-sm font-medium truncate">
            {currentSong.title}
          </div>
          <div className="text-gray-400 text-xs truncate">
            {currentSong.artist}
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onToggleLike(currentSong)}
          className="text-gray-400 hover:text-white p-1"
        >
          <Heart 
            className={`h-4 w-4 ${isLiked ? 'fill-green-500 text-green-500' : ''}`} 
          />
        </Button>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center space-y-2 flex-1 max-w-2xl">
        {/* Control Buttons */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsShuffle(!isShuffle)}
            className={`text-gray-400 hover:text-white p-1 ${isShuffle ? 'text-green-500' : ''}`}
          >
            <Shuffle className="h-4 w-4" />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onPrev}
            className="text-gray-400 hover:text-white p-1"
          >
            <SkipBack className="h-5 w-5" />
          </Button>

          <Button
            onClick={onPlayPause}
            className="bg-white text-black hover:bg-gray-200 rounded-full w-8 h-8 p-0 flex items-center justify-center"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 ml-0.5" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onNext}
            className="text-gray-400 hover:text-white p-1"
          >
            <SkipForward className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsRepeat(!isRepeat)}
            className={`text-gray-400 hover:text-white p-1 ${isRepeat ? 'text-green-500' : ''}`}
          >
            <Repeat className="h-4 w-4" />
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center space-x-3 w-full">
          <span className="text-xs text-gray-400 min-w-0">
            {formatTime(currentTime)}
          </span>
          <Slider
            value={[currentTime]}
            max={duration}
            step={1}
            onValueChange={handleProgressChange}
            className="flex-1"
          />
          <span className="text-xs text-gray-400 min-w-0">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Volume and Additional Controls */}
      <div className="flex items-center space-x-4 justify-end w-1/4">
        <Button
          variant="ghost"
          size="sm"
          className="text-gray-400 hover:text-white p-1"
        >
          <List className="h-4 w-4" />
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          className="text-gray-400 hover:text-white p-1"
        >
          <PictureInPicture2 className="h-4 w-4" />
        </Button>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleMute}
            className="text-gray-400 hover:text-white p-1"
          >
            {isMuted || volume[0] === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </Button>
          <Slider
            value={isMuted ? [0] : volume}
            max={100}
            step={1}
            onValueChange={handleVolumeChange}
            className="w-20"
          />
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;