import React, { useState } from 'react';
import { Play, Plus, Search, List, Grid3x3, Music, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';

const LibraryPage = ({ 
  isLoggedIn, 
  playlists, 
  likedSongs, 
  onPlaySong, 
  onCreatePlaylist 
}) => {
  const [viewMode, setViewMode] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlaylists = playlists.filter(playlist =>
    playlist.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const allLibraryItems = [
    {
      id: 'liked-songs',
      name: 'Liked Songs',
      type: 'playlist',
      description: `${likedSongs.length} liked songs`,
      cover: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop',
      isLiked: true
    },
    ...filteredPlaylists.map(playlist => ({
      ...playlist,
      type: 'playlist',
      isLiked: false
    }))
  ].filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isLoggedIn) {
    return (
      <div className="p-6 text-white">
        <h1 className="text-2xl font-bold mb-8">Your Library</h1>
        <div className="text-center mt-20">
          <Music className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-xl font-bold mb-4">Create your first playlist</h2>
          <p className="text-gray-400 mb-6">It's easy, we'll help you</p>
          <Button 
            onClick={onCreatePlaylist}
            className="bg-white text-black hover:bg-gray-200 font-semibold px-8 py-3 rounded-full"
          >
            Create playlist
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold">Your Library</h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={onCreatePlaylist}
            className="hover:bg-gray-800 p-2"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search in Your Library"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64 bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
            className="hover:bg-gray-800 p-2"
          >
            {viewMode === 'list' ? (
              <Grid3x3 className="h-4 w-4" />
            ) : (
              <List className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 mb-6">
        <Button 
          variant="ghost"
          className="bg-gray-800 hover:bg-gray-700 rounded-full text-sm px-4 py-2"
        >
          Recently played
        </Button>
        <Button 
          variant="ghost"
          className="hover:bg-gray-800 rounded-full text-sm px-4 py-2"
        >
          Recently added
        </Button>
        <Button 
          variant="ghost"
          className="hover:bg-gray-800 rounded-full text-sm px-4 py-2"
        >
          Alphabetical
        </Button>
        <Button 
          variant="ghost"
          className="hover:bg-gray-800 rounded-full text-sm px-4 py-2"
        >
          Creator
        </Button>
      </div>

      {/* Content */}
      {allLibraryItems.length === 0 ? (
        <div className="text-center mt-20">
          <Music className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-xl font-bold mb-4">Nothing here yet</h2>
          <p className="text-gray-400 mb-6">
            {searchQuery ? `No results for "${searchQuery}"` : 'Create your first playlist'}
          </p>
          {!searchQuery && (
            <Button 
              onClick={onCreatePlaylist}
              className="bg-white text-black hover:bg-gray-200 font-semibold px-8 py-3 rounded-full"
            >
              Create playlist
            </Button>
          )}
        </div>
      ) : (
        <>
          {viewMode === 'list' ? (
            /* List View */
            <div className="space-y-2">
              {allLibraryItems.map((item) => (
                <div 
                  key={item.id}
                  className="flex items-center space-x-4 p-2 rounded hover:bg-gray-800 cursor-pointer group"
                  onClick={() => {
                    if (item.id === 'liked-songs') {
                      // Navigate to liked songs - would use routing in real app
                      console.log('Navigate to liked songs');
                    } else {
                      // Navigate to playlist - would use routing in real app
                      console.log('Navigate to playlist:', item.name);
                    }
                  }}
                >
                  <div className="relative">
                    {item.isLiked ? (
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded flex items-center justify-center">
                        <Heart className="h-6 w-6 text-white fill-current" />
                      </div>
                    ) : (
                      <img 
                        src={item.cover}
                        alt={item.name}
                        className="w-12 h-12 rounded object-cover"
                      />
                    )}
                    <Button
                      className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity rounded w-12 h-12 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (item.songs && item.songs.length > 0) {
                          onPlaySong(item.songs[0]);
                        }
                      }}
                    >
                      <Play className="h-4 w-4 text-white fill-current" />
                    </Button>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="text-white font-medium truncate">
                      {item.name}
                    </div>
                    <div className="text-gray-400 text-sm truncate">
                      Playlist • {item.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Grid View */
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {allLibraryItems.map((item) => (
                <Card 
                  key={item.id}
                  className="bg-gray-900 bg-opacity-50 hover:bg-opacity-70 transition-all duration-300 border-none group cursor-pointer"
                  onClick={() => {
                    if (item.id === 'liked-songs') {
                      console.log('Navigate to liked songs');
                    } else {
                      console.log('Navigate to playlist:', item.name);
                    }
                  }}
                >
                  <CardContent className="p-4">
                    <div className="relative mb-4">
                      {item.isLiked ? (
                        <div className="w-full aspect-square bg-gradient-to-br from-purple-600 to-blue-600 rounded-md flex items-center justify-center">
                          <Heart className="h-12 w-12 text-white fill-current" />
                        </div>
                      ) : (
                        <img 
                          src={item.cover} 
                          alt={item.name}
                          className="w-full aspect-square object-cover rounded-md"
                        />
                      )}
                      <Button
                        className="absolute bottom-2 right-2 bg-green-500 hover:bg-green-400 rounded-full w-12 h-12 p-0 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (item.songs && item.songs.length > 0) {
                            onPlaySong(item.songs[0]);
                          }
                        }}
                      >
                        <Play className="h-5 w-5 text-black fill-current ml-0.5" />
                      </Button>
                    </div>
                    
                    <h3 className="font-semibold text-white truncate mb-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-400 truncate">
                      Playlist • {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default LibraryPage;