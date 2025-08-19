import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  MoreHorizontal, 
  Heart, 
  Download, 
  Search,
  Clock
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

const LikedSongsPage = ({ likedSongs, onPlaySong, onToggleLike }) => {
  const [isPlayingLiked, setIsPlayingLiked] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSongs = likedSongs.filter(song =>
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePlayLikedSongs = () => {
    if (likedSongs.length > 0) {
      onPlaySong(likedSongs[0]);
      setIsPlayingLiked(true);
    }
  };

  const formatDuration = (songs) => {
    if (!songs || songs.length === 0) return '0 min';
    const totalSeconds = songs.length * 180; // Mock 3 minutes per song
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours} hr ${minutes} min`;
    }
    return `${minutes} min`;
  };

  return (
    <div className="text-white">
      {/* Header */}
      <div className="bg-gradient-to-b from-purple-800 via-purple-700 to-gray-900 p-6">
        <div className="flex items-end space-x-6">
          <div className="w-60 h-60 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg shadow-2xl flex items-center justify-center">
            <Heart className="h-20 w-20 text-white fill-current" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium mb-2">Playlist</p>
            <h1 className="text-6xl font-bold mb-6">
              Liked Songs
            </h1>
            <div className="flex items-center text-sm text-gray-300">
              <span className="font-medium">Spotify</span>
              <span className="mx-2">•</span>
              <span>{likedSongs.length} songs</span>
              {likedSongs.length > 0 && (
                <>
                  <span className="mx-2">•</span>
                  <span>{formatDuration(likedSongs)}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-gradient-to-b from-gray-900 to-black p-6">
        <div className="flex items-center space-x-6 mb-6">
          <Button
            onClick={handlePlayLikedSongs}
            className="bg-green-500 hover:bg-green-400 rounded-full w-14 h-14 p-0"
            disabled={likedSongs.length === 0}
          >
            {isPlayingLiked ? (
              <Pause className="h-6 w-6 text-black fill-current" />
            ) : (
              <Play className="h-6 w-6 text-black fill-current ml-1" />
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            className="text-gray-400 hover:text-white p-2"
          >
            <Download className="h-6 w-6" />
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            className="text-gray-400 hover:text-white p-2"
          >
            <MoreHorizontal className="h-6 w-6" />
          </Button>
        </div>

        {/* Search */}
        {likedSongs.length > 0 && (
          <div className="mb-6">
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Find in liked songs"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
              />
            </div>
          </div>
        )}

        {/* Song List */}
        <div className="space-y-1">
          {likedSongs.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-gray-400">
                <Heart className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-bold mb-2">Songs you like will appear here</h3>
                <p>Save songs by tapping the heart icon.</p>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="grid grid-cols-12 gap-4 px-4 py-2 text-sm text-gray-400 border-b border-gray-800">
                <div className="col-span-1 text-center">#</div>
                <div className="col-span-5">Title</div>
                <div className="col-span-3">Album</div>
                <div className="col-span-2">Date added</div>
                <div className="col-span-1 text-center">
                  <Clock className="h-4 w-4 mx-auto" />
                </div>
              </div>

              {filteredSongs.length === 0 ? (
                <div className="text-center py-10">
                  <div className="text-gray-400">
                    <h3 className="text-lg font-medium mb-2">No songs found</h3>
                    <p>Try adjusting your search.</p>
                  </div>
                </div>
              ) : (
                filteredSongs.map((song, index) => (
                  <div 
                    key={song.id}
                    className="grid grid-cols-12 gap-4 px-4 py-2 hover:bg-gray-800 rounded cursor-pointer group"
                    onClick={() => onPlaySong(song)}
                  >
                    <div className="col-span-1 flex items-center justify-center">
                      <span className="text-gray-400 group-hover:hidden text-sm">
                        {index + 1}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="hidden group-hover:flex p-0 hover:bg-transparent"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlaySong(song);
                        }}
                      >
                        <Play className="h-4 w-4 text-white fill-current" />
                      </Button>
                    </div>
                    
                    <div className="col-span-5 flex items-center space-x-3">
                      <img 
                        src={song.cover}
                        alt={song.album}
                        className="w-10 h-10 rounded object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-white font-medium truncate">
                          {song.title}
                        </div>
                        <div className="text-gray-400 text-sm truncate">
                          {song.artist}
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-span-3 flex items-center">
                      <span className="text-gray-400 text-sm truncate hover:text-white hover:underline cursor-pointer">
                        {song.album}
                      </span>
                    </div>
                    
                    <div className="col-span-2 flex items-center">
                      <span className="text-gray-400 text-sm">
                        2 days ago
                      </span>
                    </div>
                    
                    <div className="col-span-1 flex items-center justify-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleLike(song);
                        }}
                        className="text-green-500 hover:text-green-400 p-1"
                      >
                        <Heart className="h-4 w-4 fill-current" />
                      </Button>
                      <span className="text-gray-400 text-sm">
                        {song.duration}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-white p-1"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LikedSongsPage;