'use client';

import { useRouter } from 'next/navigation';
import { loginUser } from '@/firebase/auth';
import { useState } from 'react';
import { User } from '@/types/userTypes';
import AuthComponent from '@/components/authComponent';
import ButtonComponent from '@/components/buttonComponent';

const LoginPage = () => {
  const initialValues: User = {
    email: '',
    password: '',
  };

  const navigate = useRouter();
  const [error, setError] = useState(false);

  const handleSubmit = async (values: User) => {
    setError(false);
    try {
      await loginUser(values);
      navigate.push('/gallery');
    } catch (err) {
      console.error(err);
      setError(true);
    }
  };

  const handleRegisterRedirect = () => {
    navigate.push('/auth/register');
  };

  const handleBack = () => {
    navigate.push('/');
  };

  return (
    <main className='flex min-h-screen flex-col items-center justify-center p-4'>
      <h1 className='text-2xl font-bold mb-4'>Логін</h1>
      <AuthComponent
        error={error}
        submit={handleSubmit}
        initialValues={initialValues}
        text='Залогінитись'
      />
      <ButtonComponent
        text='Зареєструватись'
        handleBack={handleBack}
        handleRedirect={handleRegisterRedirect}
      />
    </main>
  );
};

export default LoginPage;
