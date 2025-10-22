import React from 'react';
import UserIcon from './icons/UserIcon';

interface AuthProps {
  isSignedIn: boolean;
  user: { name: string, picture: string } | null;
  onSignIn: () => void;
  onSignOut: () => void;
  isAuthInitialized: boolean;
}

const Auth: React.FC<AuthProps> = ({ isSignedIn, user, onSignIn, onSignOut, isAuthInitialized }) => {
  if (!isAuthInitialized) {
    return (
      <div className="px-4 py-2 text-sm bg-gray-700 rounded-md animate-pulse">
        Loading Auth...
      </div>
    );
  }
  
  if (isSignedIn && user) {
    return (
      <div className="flex items-center gap-3 bg-gray-800/50 p-1.5 rounded-full">
        <img src={user.picture} alt={user.name} className="w-8 h-8 rounded-full" />
        <span className="text-sm font-medium hidden sm:inline pr-2">{user.name}</span>
        <button
          onClick={onSignOut}
          className="px-4 py-1.5 text-xs sm:text-sm bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-colors"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={onSignIn}
      className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-md font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-2"
    >
        <UserIcon className="w-5 h-5"/>
      Sign In with Google
    </button>
  );
};

export default Auth;
