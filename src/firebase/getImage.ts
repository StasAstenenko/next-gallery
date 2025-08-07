import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from './client';
import { ImageUrl } from '@/types/imageTypes';

export const getImages = async (): Promise<ImageUrl[]> => {
  const q = query(collection(db, 'images'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      url: data.url,
      title: data.title,
      authorId: data.authorId,
    };
  });
};
