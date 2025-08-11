import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { GoEyeClosed } from 'react-icons/go';
import { RxEyeOpen } from 'react-icons/rx';
import { twMerge } from 'tailwind-merge';

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label?: string;
  theme?: 'light' | 'dark';
  sectionClass?: string;
  inputClass?: string;
  errorClass?: string;
}

const ReactHookPasswordInput = React.forwardRef<HTMLInputElement, Props>(
  (props, ref) => {
    const {
      name,
      label,
      theme = 'light',
      sectionClass,
      inputClass,
      errorClass,
      type = 'text',
      ...rest
    } = props;

    const { control } = useFormContext();
    const [showPassword, setShowPassword] = React.useState(false);

    const isPassword = type === 'password';

    return (
      <Controller
        name={name}
        control={control}
        render={({
          field: { onChange, value, onBlur, disabled },
          fieldState: { error },
        }) => (
          <div className={twMerge('flex flex-col', sectionClass)}>
            {label && (
              <label
                htmlFor={name}
                className={twMerge(
                  'text-sm font-medium pb-2',
                  theme === 'dark' ? 'text-white/90' : 'text-gray-800'
                )}
              >
                {label}
              </label>
            )}
            <div className='w-full relative'>
              <input
                id={name}
                ref={ref}
                type={isPassword ? (showPassword ? 'text' : 'password') : type}
                onChange={onChange}
                value={value ?? ''}
                onBlur={onBlur}
                disabled={disabled}
                className={twMerge(
                  'border rounded-md px-3 py-2 w-full outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-200',
                  theme === 'dark'
                    ? 'bg-gray-900 text-white border-gray-700'
                    : 'bg-white text-black border-gray-300',
                  error ? 'border-red-500 focus:ring-red-500' : '',
                  inputClass
                )}
                {...rest}
              />

              {isPassword && (
                <button
                  type='button'
                  onClick={() => setShowPassword((prev) => !prev)}
                  className='absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700'
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <GoEyeClosed size={18} />
                  ) : (
                    <RxEyeOpen size={18} />
                  )}
                </button>
              )}
            </div>

            {error && (
              <p className={twMerge('text-xs text-red-500 mt-1', errorClass)}>
                {error.message}
              </p>
            )}
          </div>
        )}
      />
    );
  }
);

ReactHookPasswordInput.displayName = 'ReactHookTextInput';
export default ReactHookPasswordInput;
