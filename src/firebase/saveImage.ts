import { db } from './client';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

export const saveImageToFirestore = async (url: string, title: string) => {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) throw new Error('Користувач не авторизований');

  await addDoc(collection(db, 'images'), {
    url,
    title,
    authorId: user.uid,
    authorEmail: user.email,
    createdAt: serverTimestamp(),
  });
};
