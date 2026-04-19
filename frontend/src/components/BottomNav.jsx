import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, CheckSquare, History, User } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function BottomNav() {
  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/checkin', icon: CheckSquare, label: 'Check In' },
    { to: '/history', icon: History, label: 'History' },
    { to: '/profile', icon: User, label: 'Profile' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:absolute bg-[#141414]/90 backdrop-blur-md border-t border-neutral-900 pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => cn(
              "flex flex-col items-center justify-center w-full h-full gap-1 transition-colors duration-200",
              isActive ? "text-accent" : "text-neutral-500 hover:text-neutral-300"
            )}
          >
            <Icon size={24} strokeWidth={2.5} />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
