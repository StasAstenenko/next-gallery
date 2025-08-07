import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { auth, db } from './client';
import { doc, setDoc } from 'firebase/firestore';
import { User } from '@/types/userTypes';

export const registerUser = async ({ email, password }: User) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await setDoc(doc(db, 'users', userCredential.user.uid), {
    email,
    createdAt: Date.now(),
  });
  return userCredential.user;
};

export const loginUser = async ({ email, password }: User) => {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );
  return userCredential.user;
};
