import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import MusicPlayer from "./components/MusicPlayer";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import LibraryPage from "./pages/LibraryPage";
import PlaylistPage from "./pages/PlaylistPage";
import LikedSongsPage from "./pages/LikedSongsPage";
import { mockUserState } from "./mock";
import { useToast } from "./hooks/use-toast";
import { Toaster } from "./components/ui/toaster";

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userState, setUserState] = useState({
    isLoggedIn: mockUserState.isLoggedIn,
    currentUser: mockUserState.currentUser,
    playlists: mockUserState.playlists,
    likedSongs: mockUserState.likedSongs
  });
  const { toast } = useToast();

  // Playlist management
  const handleCreatePlaylist = () => {
    if (!userState.isLoggedIn) {
      // Mock login for demo
      const result = mockUserState.login('demo@spotify.com', 'password123');
      setUserState({
        isLoggedIn: mockUserState.isLoggedIn,
        currentUser: mockUserState.currentUser,
        playlists: mockUserState.playlists,
        likedSongs: mockUserState.likedSongs
      });
      toast({
        title: "Logged in successfully!",
        description: "Welcome to Spotify"
      });
    }
    
    const playlistName = `My Playlist #${userState.playlists.length + 1}`;
    const newPlaylist = mockUserState.createPlaylist(playlistName);
    setUserState(prev => ({
      ...prev,
      playlists: [...mockUserState.playlists]
    }));
    
    toast({
      title: "Playlist created!",
      description: `"${playlistName}" has been added to your library`
    });
  };

  // Music player functions
  const handlePlaySong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    // Mock next song logic - would be more sophisticated in real app
    toast({
      title: "Next song",
      description: "Playing next track..."
    });
  };

  const handlePrev = () => {
    // Mock prev song logic
    toast({
      title: "Previous song", 
      description: "Playing previous track..."
    });
  };

  const handleToggleLike = (song) => {
    const isLiked = mockUserState.toggleLikeSong(song);
    setUserState(prev => ({
      ...prev,
      likedSongs: [...mockUserState.likedSongs]
    }));
    
    toast({
      title: isLiked ? "Added to Liked Songs" : "Removed from Liked Songs",
      description: `"${song.title}" by ${song.artist}`
    });
  };

  // User authentication
  const handleLogin = (email, password) => {
    const result = mockUserState.login(email, password);
    setUserState({
      isLoggedIn: mockUserState.isLoggedIn,
      currentUser: mockUserState.currentUser,
      playlists: mockUserState.playlists,
      likedSongs: mockUserState.likedSongs
    });
    
    toast({
      title: "Logged in successfully!",
      description: "Welcome back to Spotify"
    });
  };

  const handleLogout = () => {
    mockUserState.logout();
    setUserState({
      isLoggedIn: mockUserState.isLoggedIn,
      currentUser: mockUserState.currentUser,
      playlists: mockUserState.playlists,
      likedSongs: mockUserState.likedSongs
    });
    setCurrentSong(null);
    setIsPlaying(false);
    
    toast({
      title: "Logged out",
      description: "See you next time!"
    });
  };

  const renderMainContent = () => {
    switch (activeSection) {
      case 'search':
        return (
          <SearchPage 
            searchQuery={searchQuery}
            onPlaySong={handlePlaySong}
          />
        );
      case 'library':
        return (
          <LibraryPage 
            isLoggedIn={userState.isLoggedIn}
            playlists={userState.playlists}
            likedSongs={userState.likedSongs}
            onPlaySong={handlePlaySong}
            onCreatePlaylist={handleCreatePlaylist}
          />
        );
      case 'liked':
        return (
          <LikedSongsPage 
            likedSongs={userState.likedSongs}
            onPlaySong={handlePlaySong}
            onToggleLike={handleToggleLike}
          />
        );
      default:
        if (activeSection.startsWith('playlist-')) {
          const playlistId = activeSection.replace('playlist-', '');
          const playlist = userState.playlists.find(p => p.id === playlistId);
          return (
            <PlaylistPage 
              playlist={playlist}
              onPlaySong={handlePlaySong}
              onToggleLike={handleToggleLike}
              isLoggedIn={userState.isLoggedIn}
            />
          );
        }
        return (
          <HomePage 
            onPlaySong={handlePlaySong}
            isLoggedIn={userState.isLoggedIn}
          />
        );
    }
  };

  const isCurrentSongLiked = currentSong && userState.likedSongs.some(song => song.id === currentSong.id);

  return (
    <div className="App h-screen bg-black flex flex-col overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          playlists={userState.playlists}
          onCreatePlaylist={handleCreatePlaylist}
          isLoggedIn={userState.isLoggedIn}
        />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar 
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            isLoggedIn={userState.isLoggedIn}
            currentUser={userState.currentUser}
            onLogin={handleLogin}
            onLogout={handleLogout}
            activeSection={activeSection}
          />
          
          <main className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-900 to-black">
            {renderMainContent()}
          </main>
        </div>
      </div>
      
      <MusicPlayer 
        currentSong={currentSong}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onNext={handleNext}
        onPrev={handlePrev}
        onToggleLike={handleToggleLike}
        isLiked={isCurrentSongLiked}
      />
      
      <Toaster />
    </div>
  );
}

export default App;