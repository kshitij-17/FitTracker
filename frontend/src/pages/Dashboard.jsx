import React, { useEffect, useState, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { calculateStats, getLast7Days } from '../utils/streakCalc';
import { Flame, Trophy, Activity, Target } from 'lucide-react';
import clsx from 'clsx';

export default function Dashboard() {
  const { currentUser, userGoal, checkins } = useAuth();
  
  const stats = useMemo(() => calculateStats(checkins), [checkins]);
  const last7Days = useMemo(() => getLast7Days(checkins), [checkins]);

  const getMessage = (score) => {
    if (score >= 80) return "You're on fire! Keep going 🔥";
    if (score >= 50) return "Good momentum! Don't stop now 💪";
    if (score >= 20) return "You can do this! One day at a time 🌱";
    return "Let's get back on track. Today is a fresh start 💙";
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'yes': return 'bg-accent shadow-[0_0_10px_rgba(34,197,94,0.4)]';
      case 'partial': return 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.4)]';
      case 'no': return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.4)]';
      default: return 'bg-neutral-800 border border-neutral-700';
    }
  };

  return (
    <div className="p-6 pb-24 max-w-md mx-auto w-full">
      <header className="mb-8 mt-4">
        <h1 className="text-2xl font-bold text-white mb-1">Welcome back, {currentUser?.displayName?.split(' ')[0] || 'Warrior'}</h1>
        <p className="text-neutral-400 text-sm flex items-center gap-2">
          <Target size={16} className="text-accent" />
          {userGoal?.title}
        </p>
      </header>

      {/* Momentum Card */}
      <div className="card-container mb-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Activity size={80} />
        </div>
        <h2 className="text-neutral-400 font-medium text-sm mb-4">MOMENTUM SCORE</h2>
        <div className="flex items-end gap-2 mb-4">
          <span className="text-5xl font-bold text-white">{stats.momentumScore}</span>
          <span className="text-neutral-500 font-medium mb-1">/ 100</span>
        </div>
        
        <div className="w-full bg-neutral-800 rounded-full h-3 mb-4 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-accent to-emerald-400 h-3 rounded-full transition-all duration-1000 ease-out relative"
            style={{ width: `${stats.momentumScore}%` }}
          >
            <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]"></div>
          </div>
        </div>
        <p className="text-sm font-medium text-white/90">{getMessage(stats.momentumScore)}</p>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="card-container flex flex-col items-center justify-center py-6">
          <Flame size={28} className={stats.currentStreak > 0 ? "text-orange-500 mb-2 drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]" : "text-neutral-600 mb-2"} />
          <span className="text-3xl font-bold text-white mb-1">{stats.currentStreak}</span>
          <span className="text-xs text-neutral-400 font-medium uppercase tracking-wider">Current Streak</span>
        </div>
        <div className="card-container flex flex-col items-center justify-center py-6">
          <Trophy size={28} className="text-yellow-500 mb-2 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
          <span className="text-3xl font-bold text-white mb-1">{stats.bestStreak}</span>
          <span className="text-xs text-neutral-400 font-medium uppercase tracking-wider">Best Streak</span>
        </div>
      </div>

      {/* Last 7 Days */}
      <div className="card-container">
        <h2 className="text-neutral-400 font-medium text-sm mb-4">LAST 7 DAYS</h2>
        <div className="flex justify-between items-center px-1">
          {last7Days.map((day, idx) => (
            <div key={day.date} className="flex flex-col items-center gap-2">
              <div className={clsx(
                "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                getStatusColor(day.status)
              )}>
              </div>
              <span className={clsx(
                "text-xs font-medium",
                idx === 6 ? "text-white" : "text-neutral-500"
              )}>{day.dayName}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
