import React from 'react';
import { Home, Search, Library, Plus, Heart, Music } from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

const Sidebar = ({ activeSection, setActiveSection, playlists, onCreatePlaylist, isLoggedIn }) => {
  const mainNavItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'library', label: 'Your Library', icon: Library }
  ];

  return (
    <div className="w-64 bg-black text-white h-full flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <Music className="h-8 w-8 text-green-500" />
          <span className="text-xl font-bold">Spotify</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="px-6 space-y-4">
        {mainNavItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`flex items-center space-x-4 text-sm font-medium transition-colors hover:text-white w-full text-left ${
              activeSection === item.id 
                ? 'text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <Separator className="mx-6 my-4 bg-gray-800" />

      {/* Library Section */}
      <div className="px-6 flex-1 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-gray-400">PLAYLISTS</h3>
          {isLoggedIn && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onCreatePlaylist}
              className="h-8 w-8 p-0 hover:bg-gray-800"
            >
              <Plus className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Playlists */}
        <div className="space-y-2 overflow-y-auto">
          {isLoggedIn ? (
            <>
              <button
                onClick={() => setActiveSection('liked')}
                className={`flex items-center space-x-3 text-sm transition-colors hover:text-white w-full text-left p-2 rounded ${
                  activeSection === 'liked' 
                    ? 'bg-gray-800 text-white' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded flex items-center justify-center">
                  <Heart className="h-4 w-4 text-white fill-current" />
                </div>
                <span>Liked Songs</span>
              </button>
              
              {playlists.map((playlist) => (
                <button
                  key={playlist.id}
                  onClick={() => setActiveSection(`playlist-${playlist.id}`)}
                  className={`flex items-center space-x-3 text-sm transition-colors hover:text-white w-full text-left p-2 rounded ${
                    activeSection === `playlist-${playlist.id}` 
                      ? 'bg-gray-800 text-white' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <img 
                    src={playlist.cover} 
                    alt={playlist.name}
                    className="w-8 h-8 rounded object-cover"
                  />
                  <div className="flex-1 truncate">
                    <div className="truncate">{playlist.name}</div>
                    <div className="text-xs text-gray-500 truncate">{playlist.description}</div>
                  </div>
                </button>
              ))}
            </>
          ) : (
            <div className="text-xs text-gray-500 p-2">
              <p className="mb-2">Create your first playlist</p>
              <p>It's easy, we'll help you</p>
              <Button 
                className="mt-3 bg-white text-black hover:bg-gray-200 text-sm font-semibold px-4 py-2 rounded-full"
                onClick={onCreatePlaylist}
              >
                Create playlist
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Install App */}
      <div className="p-6">
        <div className="text-xs text-gray-400 mb-2">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-gray-400 hover:text-white font-normal"
          >
            📱 Install App
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;