import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, LogOut, Settings, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { currentUser, userGoal, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Failed to log out', err);
    }
  };

  return (
    <div className="p-6 pb-24 max-w-md mx-auto w-full">
      <header className="mb-8 mt-4">
        <h1 className="text-2xl font-bold text-white">Profile</h1>
      </header>

      <div className="card-container flex items-center gap-4 mb-8">
        {currentUser?.photoURL ? (
          <img 
            src={currentUser.photoURL} 
            alt="Profile" 
            className="w-16 h-16 rounded-full border-2 border-accent object-cover"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-neutral-800 border-2 border-accent flex items-center justify-center">
            <User size={32} className="text-neutral-400" />
          </div>
        )}
        
        <div>
          <h2 className="text-lg font-bold text-white">{currentUser?.displayName || 'Fitness Warrior'}</h2>
          <p className="text-neutral-400 text-sm">{currentUser?.email}</p>
        </div>
      </div>

      <h3 className="text-neutral-400 text-sm font-medium mb-3 px-2 uppercase tracking-wider">Your Goal</h3>
      <div className="card-container mb-8 flex items-start gap-4">
        <div className="bg-accent/20 p-3 rounded-full shrink-0">
          <Target size={24} className="text-accent" />
        </div>
        <div className="flex-1">
          <h4 className="text-white font-semibold text-lg mb-1">{userGoal?.title}</h4>
          <p className="text-neutral-400 text-sm mb-3">Type: <span className="capitalize">{userGoal?.type}</span></p>
          <div className="bg-[#141414] rounded-lg p-3 border border-neutral-800">
            <span className="text-xs text-neutral-500 uppercase font-medium block mb-1">Daily Target</span>
            <span className="text-accent font-medium">{userGoal?.target}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <button className="w-full bg-card border border-neutral-800 hover:bg-cardHover text-white p-4 rounded-xl flex items-center justify-between transition-colors">
          <div className="flex items-center gap-3">
            <Settings size={20} className="text-neutral-400" />
            <span className="font-medium">Settings</span>
          </div>
          <span className="text-xs bg-neutral-800 px-2 py-1 rounded text-neutral-500">Coming soon</span>
        </button>
        
        <button 
          onClick={handleLogout}
          className="w-full bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-red-500 p-4 rounded-xl flex items-center justify-center gap-2 transition-colors font-medium mt-8"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
