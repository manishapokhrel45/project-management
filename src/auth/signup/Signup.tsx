'use client';

import { useForm, FormProvider } from 'react-hook-form';
import ReactHookTextInput from '../../components/react-hook-form/ReactHookInput';
import ReactHookPasswordInput from '../../components/react-hook-form/ReactHookPasswordInput';
import { Button } from '../../components/button/Button';

interface SignupFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const SignupPage = () => {
  const defaultValues: SignupFormValues = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  const methods = useForm<SignupFormValues>({
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isValid, isSubmitting },
  } = methods;

  const onSubmit = (data: SignupFormValues) => {
    console.log(data);
  };

  return (
    <div className='mx-auto flex h-screen max-w-xl items-center'>
      <div className='w-full rounded-md !bg-white p-6'>
        <h1 className='pt-4 flex justify-center text-center text-3xl font-bold uppercase'>
          SIGN UP
        </h1>

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className='my-10 space-y-8'>
            <ReactHookTextInput
              id='name'
              name='name'
              label='Name'
              placeholder='Full Name'
            />

            <ReactHookTextInput
              id='email'
              name='email'
              label='Email'
              placeholder='Email Address'
            />

            <ReactHookPasswordInput
              id='password'
              name='password'
              label='Password'
              type='password'
              placeholder='Password'
            />

            <ReactHookPasswordInput
              id='confirmPassword'
              name='confirmPassword'
              label='Confirm Password'
              type='password'
              placeholder='Confirm Password'
            />

            <div>
              <Button disabled={!isValid || isSubmitting} className='w-full'>
                {isSubmitting ? 'Loading...' : 'Sign Up'}
              </Button>
            </div>
          </form>
        </FormProvider>
        <p className='mt-4 text-center text-sm text-gray-600'>
          Alreay have an account?{' '}
          <a href='/auth/login' className='text-blue-600 hover:underline'>
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
