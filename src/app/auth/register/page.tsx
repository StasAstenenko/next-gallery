'use client';

import { useRouter } from 'next/navigation';
import { registerUser } from '@/firebase/auth';
import { useState } from 'react';
import { User } from '@/types/userTypes';
import AuthComponent from '@/components/authComponent';
import ButtonComponent from '@/components/buttonComponent';

const RegisterPage = () => {
  const initialValues: User = {
    email: '',
    password: '',
  };

  const navigate = useRouter();
  const [error, setError] = useState(false);

  const handleSubmit = async (values: User) => {
    setError(false);
    try {
      await registerUser(values);
      navigate.push('/gallery');
    } catch (err) {
      console.error(err);
      setError(true);
    }
  };

  const handleLoginRedirect = () => {
    navigate.push('/auth/login');
  };

  const handleBack = () => {
    navigate.push('/');
  };

  return (
    <main className='flex min-h-screen flex-col items-center justify-center p-4'>
      <h1 className='text-2xl font-bold mb-4'>Реєстрація</h1>
      <AuthComponent
        error={error}
        submit={handleSubmit}
        initialValues={initialValues}
        text='Зареєструватись'
      />
      <ButtonComponent
        text='Залогінитись'
        handleBack={handleBack}
        handleRedirect={handleLoginRedirect}
      />
    </main>
  );
};

export default RegisterPage;
