// Mock data for Spotify clone

export const mockTrendingSongs = [
  {
    id: "1",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    duration: "3:20",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: "2", 
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    album: "Fine Line",
    cover: "https://images.unsplash.com/photo-1571974599782-87624638275c?w=300&h=300&fit=crop",
    duration: "2:54",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: "3",
    title: "Levitating", 
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&h=300&fit=crop",
    duration: "3:23",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: "4",
    title: "Good 4 U",
    artist: "Olivia Rodrigo", 
    album: "SOUR",
    cover: "https://images.unsplash.com/photo-1601933973783-43cf8a7d4c5f?w=300&h=300&fit=crop",
    duration: "2:58",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    id: "5",
    title: "Stay",
    artist: "The Kid LAROI, Justin Bieber",
    album: "Stay",
    cover: "https://images.unsplash.com/photo-1571173069043-c5a5bb2b6ce8?w=300&h=300&fit=crop", 
    duration: "2:21",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },
  {
    id: "6",
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harry's House", 
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    duration: "2:47",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  }
];

export const mockPopularArtists = [
  {
    id: "1",
    name: "The Weeknd",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop&crop=face",
    followers: "85.2M"
  },
  {
    id: "2", 
    name: "Drake",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=face",
    followers: "78.4M"
  },
  {
    id: "3",
    name: "Taylor Swift", 
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face",
    followers: "89.1M"
  },
  {
    id: "4",
    name: "Post Malone",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    followers: "65.7M"
  },
  {
    id: "5", 
    name: "Billie Eilish",
    image: "https://images.unsplash.com/photo-1494790108755-2616c27b3e15?w=300&h=300&fit=crop&crop=face",
    followers: "72.3M"
  },
  {
    id: "6",
    name: "Dua Lipa",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face", 
    followers: "58.9M"
  },
  {
    id: "7",
    name: "Ed Sheeran",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    followers: "91.2M" 
  }
];

export const mockPlaylists = [
  {
    id: "1",
    name: "My Playlist #1",
    description: "Created by you",
    cover: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop",
    songs: mockTrendingSongs.slice(0, 3)
  },
  {
    id: "2", 
    name: "Favorites",
    description: "Your liked songs",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop", 
    songs: mockTrendingSongs.slice(1, 4)
  }
];

export const mockRecentlyPlayed = [
  ...mockTrendingSongs.slice(0, 3),
  ...mockPlaylists.slice(0, 1)
];

export const mockSearchResults = {
  songs: mockTrendingSongs,
  artists: mockPopularArtists.slice(0, 4),
  playlists: mockPlaylists
};

// User state management for frontend-only app
export class MockUserState {
  constructor() {
    this.currentUser = null;
    this.isLoggedIn = false;
    this.playlists = [...mockPlaylists];
    this.likedSongs = [];
    this.recentlyPlayed = [...mockRecentlyPlayed];
  }

  login(email, password) {
    // Mock login - always successful for demo
    this.currentUser = {
      id: "user1", 
      name: "Music Lover",
      email: email,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    };
    this.isLoggedIn = true;
    return { success: true, user: this.currentUser };
  }

  logout() {
    this.currentUser = null;
    this.isLoggedIn = false;
    return { success: true };
  }

  createPlaylist(name, description = "") {
    const newPlaylist = {
      id: Date.now().toString(),
      name,
      description: description || `Created by ${this.currentUser?.name || 'you'}`,
      cover: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop",
      songs: []
    };
    this.playlists.push(newPlaylist);
    return newPlaylist;
  }

  addToPlaylist(playlistId, song) {
    const playlist = this.playlists.find(p => p.id === playlistId);
    if (playlist) {
      const exists = playlist.songs.find(s => s.id === song.id);
      if (!exists) {
        playlist.songs.push(song);
      }
    }
    return playlist;
  }

  toggleLikeSong(song) {
    const existingIndex = this.likedSongs.findIndex(s => s.id === song.id);
    if (existingIndex !== -1) {
      this.likedSongs.splice(existingIndex, 1);
      return false; // unliked
    } else {
      this.likedSongs.push(song);
      return true; // liked
    }
  }

  search(query) {
    const lowercaseQuery = query.toLowerCase();
    return {
      songs: mockTrendingSongs.filter(song => 
        song.title.toLowerCase().includes(lowercaseQuery) ||
        song.artist.toLowerCase().includes(lowercaseQuery) ||
        song.album.toLowerCase().includes(lowercaseQuery)
      ),
      artists: mockPopularArtists.filter(artist =>
        artist.name.toLowerCase().includes(lowercaseQuery)
      ),
      playlists: this.playlists.filter(playlist =>
        playlist.name.toLowerCase().includes(lowercaseQuery)
      )
    };
  }
}

// Global instance for the app
export const mockUserState = new MockUserState();