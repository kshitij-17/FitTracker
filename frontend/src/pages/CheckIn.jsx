import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase/config';
import { doc, setDoc } from 'firebase/firestore';
import { format } from 'date-fns';
import { Check, Minus, X, AlertCircle } from 'lucide-react';

export default function CheckIn() {
  const { currentUser, userGoal, checkins } = useAuth();
  const [saving, setSaving] = useState(false);
  const [dateStr] = useState(() => format(new Date(), 'yyyy-MM-dd'));
  
  const todayCheckin = checkins.find(c => c.date === dateStr);
  const todayStatus = todayCheckin ? todayCheckin.status : null;

  const handleCheckIn = async (status) => {
    if (saving || todayStatus) return;
    try {
      setSaving(true);
      const data = {
        date: dateStr,
        status: status,
        timestamp: new Date().toISOString()
      };
      await setDoc(doc(db, 'users', currentUser.uid, 'checkins', dateStr), data);
    } catch (err) {
      console.error('Error saving checkin:', err);
      alert('Failed to save check-in.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 flex flex-col h-full min-h-[calc(100vh-80px)] items-center justify-center">
      <div className="w-full max-w-sm flex flex-col items-center">
        
        <h1 className="text-3xl font-bold text-white mb-2 text-center">Daily Check-In</h1>
        <p className="text-neutral-400 mb-10 text-center">{format(new Date(), 'EEEE, MMMM do')}</p>

        <div className="card-container w-full mb-8 relative overflow-hidden text-center p-8">
          <div className="absolute top-0 right-0 p-3 opacity-20">
            <AlertCircle size={40} />
          </div>
          <h2 className="text-neutral-400 text-sm font-medium mb-2 uppercase tracking-wide">Your Goal</h2>
          <p className="text-xl font-bold text-white mb-1">{userGoal?.title}</p>
          <p className="text-accent text-sm font-medium bg-accent/10 inline-block px-3 py-1 rounded-full mt-3">
            Target: {userGoal?.target}
          </p>
        </div>

        {todayStatus ? (
          <div className="w-full card-container flex flex-col items-center justify-center p-10 text-center border-accent/30 bg-accent/5">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,0,0,0.5)] ${
              todayStatus === 'yes' ? 'bg-accent' : 
              todayStatus === 'partial' ? 'bg-yellow-500' : 'bg-red-500'
            }`}>
              {todayStatus === 'yes' && <Check size={40} className="text-white" />}
              {todayStatus === 'partial' && <Minus size={40} className="text-white" />}
              {todayStatus === 'no' && <X size={40} className="text-white" />}
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Checked In!</h2>
            <p className="text-neutral-400">
              You marked today as <span className="text-white font-bold uppercase">{todayStatus}</span>. See you tomorrow!
            </p>
          </div>
        ) : (
          <div className="w-full flex flex-col gap-4">
            <h3 className="text-center text-lg font-medium text-white mb-2">Did you complete your goal today?</h3>
            
            <button 
              onClick={() => handleCheckIn('yes')}
              disabled={saving}
              className="bg-[#1c1c1c] border-2 border-accent hover:bg-accent/20 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 active:scale-95 flex items-center justify-center gap-3 w-full"
            >
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                <Check size={20} className="text-white" />
              </div>
              <span className="text-lg">Yes, completely ✅</span>
            </button>

            <button 
              onClick={() => handleCheckIn('partial')}
              disabled={saving}
              className="bg-[#1c1c1c] border-2 border-yellow-500 hover:bg-yellow-500/20 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 active:scale-95 flex items-center justify-center gap-3 w-full"
            >
              <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center">
                <Minus size={20} className="text-white" />
              </div>
              <span className="text-lg">Partially 🟡</span>
            </button>

            <button 
              onClick={() => handleCheckIn('no')}
              disabled={saving}
              className="bg-[#1c1c1c] border-2 border-red-500 hover:bg-red-500/20 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 active:scale-95 flex items-center justify-center gap-3 w-full"
            >
              <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                <X size={20} className="text-white" />
              </div>
              <span className="text-lg">No, missed it ❌</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
