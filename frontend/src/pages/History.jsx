import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { format, parseISO } from 'date-fns';
import { Check, Minus, X, Calendar as CalendarIcon } from 'lucide-react';

export default function History() {
  const { checkins } = useAuth();
  const history = checkins.slice(0, 30);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'yes': return <div className="bg-accent/20 p-2 rounded-full"><Check size={20} className="text-accent" /></div>;
      case 'partial': return <div className="bg-yellow-500/20 p-2 rounded-full"><Minus size={20} className="text-yellow-500" /></div>;
      case 'no': return <div className="bg-red-500/20 p-2 rounded-full"><X size={20} className="text-red-500" /></div>;
      default: return null;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'yes': return <span className="text-accent font-semibold">Completed</span>;
      case 'partial': return <span className="text-yellow-500 font-semibold">Partial</span>;
      case 'no': return <span className="text-red-500 font-semibold">Missed</span>;
      default: return null;
    }
  };

  return (
    <div className="p-6 pb-24 max-w-md mx-auto w-full">
      <header className="mb-8 mt-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">History</h1>
          <p className="text-neutral-400 text-sm">Last 30 check-ins</p>
        </div>
        <div className="bg-card p-3 rounded-xl border border-neutral-800">
          <CalendarIcon size={24} className="text-accent" />
        </div>
      </header>

      <div className="space-y-3">
        {history.length === 0 ? (
          <div className="text-center py-10 card-container">
            <p className="text-neutral-400">No check-ins yet. Start today!</p>
          </div>
        ) : (
          history.map((item) => {
            const dateObj = parseISO(item.date);
            return (
              <div key={item.date} className="bg-card border border-neutral-800 rounded-xl p-4 flex items-center justify-between transition-transform duration-200 hover:scale-[1.02]">
                <div className="flex items-center gap-4">
                  {getStatusIcon(item.status)}
                  <div>
                    <p className="text-white font-medium">{format(dateObj, 'MMM do, yyyy')}</p>
                    <p className="text-neutral-500 text-xs">{format(dateObj, 'EEEE')}</p>
                  </div>
                </div>
                <div>
                  {getStatusText(item.status)}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  );
}
