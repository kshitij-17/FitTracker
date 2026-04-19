import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../firebase/config';
import { onAuthStateChanged, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { googleProvider } from '../firebase/config';
import { doc, getDoc, setDoc, collection, query, orderBy, onSnapshot } from 'firebase/firestore';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userGoal, setUserGoal] = useState(null);
  const [checkins, setCheckins] = useState([]);

  useEffect(() => {
    let unsubscribeCheckins = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Fetch user goal
        const goalRef = doc(db, 'users', user.uid, 'goals', 'current');
        const goalSnap = await getDoc(goalRef);
        if (goalSnap.exists()) {
          setUserGoal(goalSnap.data());
        } else {
          setUserGoal(null);
        }

        // Listen to checkins
        const q = query(collection(db, 'users', user.uid, 'checkins'), orderBy('date', 'desc'));
        unsubscribeCheckins = onSnapshot(q, (snapshot) => {
          const data = [];
          snapshot.forEach(d => data.push(d.data()));
          setCheckins(data);
        });
      } else {
        setUserGoal(null);
        setCheckins([]);
        if (unsubscribeCheckins) {
          unsubscribeCheckins();
          unsubscribeCheckins = null;
        }
      }
      setLoading(false);
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeCheckins) unsubscribeCheckins();
    };
  }, []);

  const loginWithGoogle = async () => {
    return signInWithPopup(auth, googleProvider);
  };

  const loginWithEmail = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signupWithEmail = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    return signOut(auth);
  };
  
  const refreshGoal = async () => {
    if (currentUser) {
      const goalRef = doc(db, 'users', currentUser.uid, 'goals', 'current');
      const goalSnap = await getDoc(goalRef);
      if (goalSnap.exists()) {
        setUserGoal(goalSnap.data());
      }
    }
  }

  const value = {
    currentUser,
    userGoal,
    checkins,
    refreshGoal,
    loginWithGoogle,
    loginWithEmail,
    signupWithEmail,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
