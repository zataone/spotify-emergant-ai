import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Search, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from './ui/dropdown-menu';

const TopBar = ({ 
  searchQuery, 
  onSearchChange, 
  isLoggedIn, 
  currentUser, 
  onLogin, 
  onLogout, 
  activeSection 
}) => {
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleAuthClick = () => {
    if (isLoggedIn) {
      onLogout();
    } else {
      // Mock login for demo
      onLogin('demo@spotify.com', 'password123');
    }
  };

  return (
    <div className="bg-black bg-opacity-90 text-white p-4 flex items-center justify-between backdrop-blur-sm">
      {/* Navigation */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="rounded-full bg-black bg-opacity-70 hover:bg-opacity-80"
            disabled
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="rounded-full bg-black bg-opacity-70 hover:bg-opacity-80"
            disabled
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Search Bar - only show on search page */}
        {activeSection === 'search' && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="What do you want to listen to?"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 w-80 bg-white text-black placeholder:text-gray-600 border-none rounded-full"
            />
          </div>
        )}
      </div>

      {/* Right Side - User Actions */}
      <div className="flex items-center space-x-4">
        {!isLoggedIn ? (
          <>
            <Button 
              variant="ghost" 
              className="text-gray-300 hover:text-white font-semibold"
            >
              Premium
            </Button>
            <Button 
              variant="ghost" 
              className="text-gray-300 hover:text-white font-semibold"
            >
              Support
            </Button>
            <Button 
              variant="ghost" 
              className="text-gray-300 hover:text-white font-semibold"
            >
              Download
            </Button>
            <div className="h-4 w-px bg-gray-600"></div>
            <Button 
              variant="ghost" 
              className="text-gray-300 hover:text-white font-semibold"
            >
              Sign up
            </Button>
            <Button 
              onClick={handleAuthClick}
              className="bg-white text-black hover:bg-gray-200 font-semibold px-8 rounded-full"
            >
              Log in
            </Button>
          </>
        ) : (
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              className="text-gray-300 hover:text-white font-semibold"
            >
              Premium
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="rounded-full bg-black bg-opacity-70 hover:bg-opacity-80 p-1"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={currentUser?.avatar} />
                    <AvatarFallback>
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-gray-800 border-gray-700">
                <DropdownMenuItem className="text-white hover:bg-gray-700">
                  Account
                </DropdownMenuItem>
                <DropdownMenuItem className="text-white hover:bg-gray-700">
                  Profile  
                </DropdownMenuItem>
                <DropdownMenuItem className="text-white hover:bg-gray-700">
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="text-white hover:bg-gray-700"
                  onClick={handleAuthClick}
                >
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopBar;