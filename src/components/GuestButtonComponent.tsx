'use client';

import { signOut } from 'firebase/auth';
import { auth } from '@/firebase/client';
import { useRouter } from 'next/navigation';

const GuestButtonComponent = () => {
  const navigate = useRouter();

  const handleGuestLogin = async () => {
    await signOut(auth);
    navigate.push('/gallery');
  };

  return (
    <button
      onClick={handleGuestLogin}
      className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700'
      title='Без логіну не зможете завантажити картинки'
    >
      Увійти як гість
    </button>
  );
};

export default GuestButtonComponent;
