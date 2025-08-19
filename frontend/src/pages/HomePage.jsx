import React from 'react';
import { Play, MoreHorizontal } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { mockTrendingSongs, mockPopularArtists } from '../mock';

const HomePage = ({ onPlaySong, isLoggedIn }) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="p-6 text-white">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-8">
        {isLoggedIn ? getGreeting() : 'Welcome to Spotify'}
      </h1>

      {/* Trending Songs Section */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Trending songs</h2>
          <Button 
            variant="ghost" 
            className="text-gray-400 hover:text-white text-sm font-semibold"
          >
            Show all
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
          {mockTrendingSongs.map((song) => (
            <Card 
              key={song.id}
              className="bg-gray-900 bg-opacity-50 hover:bg-opacity-70 transition-all duration-300 border-none group cursor-pointer"
              onClick={() => onPlaySong(song)}
            >
              <CardContent className="p-4">
                <div className="relative mb-4">
                  <img 
                    src={song.cover} 
                    alt={song.album}
                    className="w-full aspect-square object-cover rounded-md"
                  />
                  <Button
                    className="absolute bottom-2 right-2 bg-green-500 hover:bg-green-400 rounded-full w-12 h-12 p-0 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlaySong(song);
                    }}
                  >
                    <Play className="h-5 w-5 text-black fill-current ml-0.5" />
                  </Button>
                </div>
                
                <h3 className="font-semibold text-white truncate mb-1">
                  {song.title}
                </h3>
                <p className="text-sm text-gray-400 truncate">
                  {song.artist}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Popular Artists Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Popular artists</h2>
          <Button 
            variant="ghost" 
            className="text-gray-400 hover:text-white text-sm font-semibold"
          >
            Show all
          </Button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-4">
          {mockPopularArtists.map((artist) => (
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

      {/* Recently Played Section (only if logged in) */}
      {isLoggedIn && (
        <section className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Recently played</h2>
            <Button 
              variant="ghost" 
              className="text-gray-400 hover:text-white text-sm font-semibold"
            >
              Show all
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2">
            {mockTrendingSongs.slice(0, 6).map((song) => (
              <Card 
                key={`recent-${song.id}`}
                className="bg-gray-800 hover:bg-gray-700 transition-colors border-none group cursor-pointer overflow-hidden"
                onClick={() => onPlaySong(song)}
              >
                <CardContent className="p-0">
                  <div className="flex items-center">
                    <img 
                      src={song.cover} 
                      alt={song.album}
                      className="w-20 h-20 object-cover"
                    />
                    <div className="flex-1 p-4 min-w-0">
                      <h4 className="font-medium text-white truncate text-sm">
                        {song.title}
                      </h4>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;