import { User } from '@/types/userTypes';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';

interface AuthComponentProps {
  initialValues: InitialValues;
  error: boolean;
  text: string;
  submit: (values: User) => void;
}

interface InitialValues {
  email: string;
  password: string;
}

const AuthComponent = ({
  error,
  submit,
  initialValues,
  text,
}: AuthComponentProps) => {
  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Невірний формат email')
      .required('Email є обовʼязковим'),
    password: Yup.string()
      .min(8, 'Пароль повинен містити щонайменше 8 символів')
      .required('Пароль є обовʼязковим'),
  });
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={submit}
    >
      {({ isSubmitting }) => (
        <Form className='w-full max-w-sm flex flex-col gap-4 mb-5'>
          <Field
            type='email'
            name='email'
            placeholder='Email'
            className='border p-2 rounded'
          />
          <ErrorMessage
            name='email'
            component='div'
            className='text-red-500 text-sm'
          />

          <Field
            type='password'
            name='password'
            placeholder='Пароль'
            className='border p-2 rounded'
          />
          <ErrorMessage
            name='password'
            component='div'
            className='text-red-500 text-sm'
          />

          {error && (
            <div className='text-red-500 text-sm'>
              Невірний email або пароль
            </div>
          )}

          <button
            type='submit'
            disabled={isSubmitting}
            className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700'
          >
            {text}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default AuthComponent;
