'use client';

import { useState, useEffect } from 'react';
import { User } from '../types';
import { createUser, getUser, updateUserCredits } from '../services/user';

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would get the user from Farcaster context
    // For demo, we'll create or get a demo user
    const initUser = () => {
      let userId = localStorage.getItem('contentsynth_user_id');
      let currentUser: User;

      if (userId) {
        currentUser = getUser(userId) || createUser();
      } else {
        currentUser = createUser();
        localStorage.setItem('contentsynth_user_id', currentUser.userId);
      }

      setUser(currentUser);
      setLoading(false);
    };

    initUser();
  }, []);

  const buyCredits = (amount: number = 100) => {
    if (!user) return false;
    
    // In a real app, this would process payment
    const success = updateUserCredits(user.userId, amount);
    if (success) {
      setUser({ ...user, creditBalance: user.creditBalance + amount });
    }
    return success;
  };

  const spendCredits = (amount: number) => {
    if (!user || user.creditBalance < amount) return false;
    
    const success = updateUserCredits(user.userId, -amount);
    if (success) {
      setUser({ ...user, creditBalance: user.creditBalance - amount });
    }
    return success;
  };

  return {
    user,
    loading,
    buyCredits,
    spendCredits,
  };
}
