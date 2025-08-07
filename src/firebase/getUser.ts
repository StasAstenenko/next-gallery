import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './client';

export const getCurrentUserId = async (): Promise<string | null> => {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user ? user.uid : null);
    });
  });
};
