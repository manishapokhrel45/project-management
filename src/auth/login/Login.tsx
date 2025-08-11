'use client';

import { useForm, FormProvider } from 'react-hook-form';
import ReactHookTextInput from '../../components/react-hook-form/ReactHookInput';
import ReactHookPasswordInput from '../../components/react-hook-form/ReactHookPasswordInput';
import { Button } from '../../components/button/Button';

interface LoginFormValues {
  email: string;
  password: string;
}

const LoginPage = () => {
  const defaultValues = {
    email: '',
    password: '',
  };

  const methods = useForm({
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isValid, isSubmitting },
  } = methods;

  const onSubmit = (data: LoginFormValues) => {
    console.log(data);
  };

  return (
    <div className='mx-auto flex h-screen max-w-xl items-center'>
      <div className='w-full rounded-md !bg-white p-6'>
        <h1 className='pt-4 flex justify-center text-center text-3xl font-bold uppercase'>
          LOG IN
        </h1>

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className='my-10 space-y-8'>
            <ReactHookTextInput
              id='email'
              name='email'
              label='Email'
              placeholder='Email'
            />

            <ReactHookPasswordInput
              id='password'
              name='password'
              label='Password'
              type='password'
              placeholder='Password'
            />

            <div>
              <Button disabled={!isValid || isSubmitting} className='w-full'>
                {isSubmitting ? 'Loading...' : 'Sign In'}
              </Button>
            </div>
          </form>
        </FormProvider>

        <p className='mt-4 text-center text-sm text-gray-600'>
          Don&apos;t have an account?{' '}
          <a href='/auth/signup' className='text-blue-600 hover:underline'>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
