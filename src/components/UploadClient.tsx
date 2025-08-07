'use client';

import { uploadImageToImgbb } from '@/app/api/uploadImage';
import { saveImageToFirestore } from '@/firebase/saveImage';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const imgbbAPIKey: string | null = process.env.NEXT_PUBLIC_APIKEY_IMAGE || null;

const UploadClient = () => {
  const [name, setName] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
    }
  };

  const handleUpload = async () => {
    if (!file || !name.trim()) return;

    setLoading(true);
    try {
      const { data } = await uploadImageToImgbb(file, imgbbAPIKey);
      await saveImageToFirestore(data.url, name);
      navigate.push('/gallery');
    } catch (error) {
      console.error(error);
      alert('Помилка при завантаженні');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate.push('/gallery');
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-screen px-4 bg-gray-100'>
      <div className='bg-white p-6 rounded-lg shadow-md w-full max-w-md'>
        <h1 className='text-2xl font-semibold mb-4 text-center'>
          Завантажити зображення
        </h1>
        <button
          onClick={handleBack}
          className={`w-full py-2 px-4 rounded-md text-white font-semibold transition bg-blue-500 mb-5`}
        >
          Назад
        </button>
        <input
          type='file'
          accept='image/*'
          onChange={handleFileChange}
          className='w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100 mb-4'
        />
        <input
          type='text'
          placeholder='Назва зображення'
          value={name}
          onChange={(e) => setName(e.target.value)}
          className='mb-4 w-full border rounded px-3 py-2 text-sm'
        />

        <button
          onClick={handleUpload}
          disabled={loading || !file}
          className={`w-full py-2 px-4 rounded-md text-white font-semibold transition ${
            loading || !file
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? 'Завантаження...' : 'Завантажити'}
        </button>
      </div>
    </div>
  );
};

export default UploadClient;
