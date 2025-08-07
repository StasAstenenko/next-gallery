'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ImageUrl } from '@/types/imageTypes';
import { getCurrentUserId } from '@/firebase/getUser';
import { deleteImage } from '@/firebase/deleteImage';
import { getImages } from '@/firebase/getImage';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/firebase/client';

const GalleryClient = () => {
  const [user, setUser] = useState<string | null>(null);
  const [images, setImages] = useState<ImageUrl[]>([]);
  console.log(user);

  const fetchImages = async () => {
    const data = await getImages();
    setImages(data);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser.uid);
      } else {
        setUser(null);
      }
      await fetchImages();
    });

    return () => unsubscribe(); // очищення підписки
  }, []);

  const handleDelete = async (id: string) => {
    await deleteImage(id);
    await fetchImages();
  };

  return (
    <>
      <div className='flex items-center justify-end mb-6'>
        {user && (
          <Link href='/uploadImage'>
            <button className='bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow transition'>
              ➕ Завантажити зображення
            </button>
          </Link>
        )}
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
        {images.map((img) => (
          <div
            key={img.id}
            className='relative rounded shadow hover:shadow-lg transition'
          >
            <Image
              src={img.url}
              alt='photo'
              width={300}
              height={300}
              className='object-cover w-full h-full'
            />
            <div className='absolute bottom-0 bg-black bg-opacity-60 w-full text-white text-sm px-2 py-1'>
              {img.title}
            </div>
            {user === img.authorId && (
              <button
                onClick={() => handleDelete(img.id)}
                className='absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1 rounded'
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default GalleryClient;
