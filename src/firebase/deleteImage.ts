import { deleteDoc, doc } from 'firebase/firestore';
import { db } from './client';

export const deleteImage = async (id: string) => {
  await deleteDoc(doc(db, 'images', id));
};
