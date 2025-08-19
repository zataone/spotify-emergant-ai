import React, { useState, useEffect } from 'react';
import { Play, Music, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { mockUserState } from '../mock';

const SearchPage = ({ searchQuery, onPlaySong }) => {
  const [searchResults, setSearchResults] = useState({
    songs: [],
    artists: [],
    playlists: []
  });

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = mockUserState.search(searchQuery);
      setSearchResults(results);
    } else {
      setSearchResults({ songs: [], artists: [], playlists: [] });
    }
  }, [searchQuery]);

  const hasResults = searchResults.songs.length > 0 || 
                   searchResults.artists.length > 0 || 
                   searchResults.playlists.length > 0;

  if (!searchQuery.trim()) {
    return (
      <div className="p-6 text-white">
        <h1 className="text-2xl font-bold mb-8">Search</h1>
        <div className="text-center text-gray-400 mt-20">
          <Music className="h-16 w-16 mx-auto mb-4 opacity-50" />
          <p className="text-xl mb-2">Find your sound</p>
          <p>Search for artists, songs, albums, and more.</p>
        </div>
      </div>
    );
  }

  if (!hasResults) {
    return (
      <div className="p-6 text-white">
        <h1 className="text-2xl font-bold mb-8">
          Search results for "{searchQuery}"
        </h1>
        <div className="text-center text-gray-400 mt-20">
          <Music className="h-16 w-16 mx-auto mb-4 opacity-50" />
          <p className="text-xl mb-2">No results found</p>
          <p>Try different keywords or check your spelling.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-8">
        Search results for "{searchQuery}"
      </h1>

      {/* Top Result */}
      {(searchResults.songs.length > 0 || searchResults.artists.length > 0) && (
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">Top result</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {searchResults.songs.length > 0 && (
              <Card 
                className="bg-gray-800 hover:bg-gray-700 border-none cursor-pointer group p-6"
                onClick={() => onPlaySong(searchResults.songs[0])}
              >
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <img 
                      src={searchResults.songs[0].cover}
                      alt={searchResults.songs[0].album}
                      className="w-24 h-24 rounded object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-2xl font-bold text-white mb-2 truncate">
                        {searchResults.songs[0].title}
                      </h3>
                      <p className="text-gray-400 mb-4">
                        Song • {searchResults.songs[0].artist}
                      </p>
                      <Button
                        className="bg-green-500 hover:bg-green-400 rounded-full w-12 h-12 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlaySong(searchResults.songs[0]);
                        }}
                      >
                        <Play className="h-5 w-5 text-black fill-current ml-0.5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {searchResults.artists.length > 0 && (
              <Card className="bg-gray-800 hover:bg-gray-700 border-none cursor-pointer group p-6">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <img 
                      src={searchResults.artists[0].image}
                      alt={searchResults.artists[0].name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-2xl font-bold text-white mb-2 truncate">
                        {searchResults.artists[0].name}
                      </h3>
                      <p className="text-gray-400 mb-4">
                        Artist • {searchResults.artists[0].followers} followers
                      </p>
                      <Button
                        className="bg-green-500 hover:bg-green-400 rounded-full w-12 h-12 p-0"
                      >
                        <Play className="h-5 w-5 text-black fill-current ml-0.5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      )}

      {/* Songs */}
      {searchResults.songs.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">Songs</h2>
          <div className="space-y-2">
            {searchResults.songs.slice(0, 4).map((song, index) => (
              <div 
                key={song.id}
                className="flex items-center space-x-4 p-2 rounded hover:bg-gray-800 cursor-pointer group"
                onClick={() => onPlaySong(song)}
              >
                <div className="w-10 flex justify-center">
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
                
                <img 
                  src={song.cover}
                  alt={song.album}
                  className="w-12 h-12 rounded object-cover"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="text-white font-medium truncate">
                    {song.title}
                  </div>
                  <div className="text-gray-400 text-sm truncate">
                    {song.artist}
                  </div>
                </div>
                
                <div className="text-gray-400 text-sm">
                  {song.duration}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Artists */}
      {searchResults.artists.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">Artists</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {searchResults.artists.map((artist) => (
              <Card 
                key={artist.id}
                className="bg-gray-900 bg-opacity-50 hover:bg-opacity-70 transition-all duration-300 border-none group cursor-pointer"
              >
                <CardContent className="p-4">
                  <div className="relative mb-4">
                    <img 
                      src={artist.image} 
                      alt={artist.name}
                      className="w-full aspect-square object-cover rounded-full"
                    />
                    <Button
                      className="absolute bottom-2 right-2 bg-green-500 hover:bg-green-400 rounded-full w-12 h-12 p-0 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
                    >
                      <Play className="h-5 w-5 text-black fill-current ml-0.5" />
                    </Button>
                  </div>
                  
                  <h3 className="font-semibold text-white text-center truncate mb-1">
                    {artist.name}
                  </h3>
                  <p className="text-sm text-gray-400 text-center">
                    Artist
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Playlists */}
      {searchResults.playlists.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-4">Playlists</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {searchResults.playlists.map((playlist) => (
              <Card 
                key={playlist.id}
                className="bg-gray-900 bg-opacity-50 hover:bg-opacity-70 transition-all duration-300 border-none group cursor-pointer"
              >
                <CardContent className="p-4">
                  <div className="relative mb-4">
                    <img 
                      src={playlist.cover} 
                      alt={playlist.name}
                      className="w-full aspect-square object-cover rounded-md"
                    />
                    <Button
                      className="absolute bottom-2 right-2 bg-green-500 hover:bg-green-400 rounded-full w-12 h-12 p-0 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
                    >
                      <Play className="h-5 w-5 text-black fill-current ml-0.5" />
                    </Button>
                  </div>
                  
                  <h3 className="font-semibold text-white truncate mb-1">
                    {playlist.name}
                  </h3>
                  <p className="text-sm text-gray-400 truncate">
                    {playlist.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default SearchPage;