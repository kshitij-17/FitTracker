import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase/config';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { Target } from 'lucide-react';

export default function Onboarding() {
  const { currentUser, refreshGoal } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [goal, setGoal] = useState({
    title: '',
    type: 'workout',
    target: '',
  });

  async function handleSubmit(e) {
    e.preventDefault();
    if (!goal.title || !goal.target) return;

    try {
      setLoading(true);
      const goalData = {
        ...goal,
        startDate: new Date().toISOString(),
        createdAt: new Date().toISOString()
      };
      
      await setDoc(doc(db, 'users', currentUser.uid, 'goals', 'current'), goalData);
      
      // Update basic user profile just in case
      await setDoc(doc(db, 'users', currentUser.uid), {
        email: currentUser.email,
        name: currentUser.displayName || 'User',
        photoURL: currentUser.photoURL || '',
        createdAt: new Date().toISOString()
      }, { merge: true });

      await refreshGoal();
      navigate('/');
    } catch (err) {
      console.error('Error saving goal:', err);
      alert('Failed to save goal. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12">
      <div className="card-container w-full max-w-sm">
        <div className="flex justify-center mb-6">
          <div className="bg-accent/20 p-4 rounded-full">
            <Target size={32} className="text-accent" />
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-center mb-2 text-white">Set Your Goal</h1>
        <p className="text-neutral-400 text-center mb-8 text-sm">
          What do you want to achieve consistently? You can only focus on one main goal at a time.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">Goal Title</label>
            <input
              type="text"
              placeholder="e.g. Workout 5 days a week"
              className="input-field"
              value={goal.title}
              onChange={(e) => setGoal({ ...goal, title: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">Type</label>
            <select
              className="input-field appearance-none"
              value={goal.type}
              onChange={(e) => setGoal({ ...goal, type: e.target.value })}
            >
              <option value="workout">Workout</option>
              <option value="diet">Diet / Nutrition</option>
              <option value="sleep">Sleep</option>
              <option value="steps">Steps / Active</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">Daily Target Description</label>
            <input
              type="text"
              placeholder="e.g. 30 mins, 10k steps, hit macros"
              className="input-field"
              value={goal.target}
              onChange={(e) => setGoal({ ...goal, target: e.target.value })}
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn-primary w-full mt-8"
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Start My Journey'}
          </button>
        </form>
      </div>
    </div>
  );
}
