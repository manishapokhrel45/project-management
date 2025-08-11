import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { twMerge } from 'tailwind-merge';

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label?: string;
  theme?: 'light' | 'dark';
  sectionClass?: string;
  inputClass?: string;
  errorClass?: string;
}

const ReactHookTextInput = React.forwardRef<HTMLInputElement, Props>(
  (props, ref) => {
    const {
      name,
      label,
      theme = 'light',
      sectionClass,
      inputClass,
      errorClass,
      ...rest
    } = props;

    const { control } = useFormContext();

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

            <input
              id={name}
              ref={ref}
              onChange={onChange}
              value={value ?? ''}
              onBlur={onBlur}
              disabled={disabled}
              className={twMerge(
                'border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-200',
                theme === 'dark'
                  ? 'bg-gray-900 text-white border-gray-700'
                  : 'bg-white text-black border-gray-300',
                error ? 'border-red-500 focus:ring-red-500' : '',
                inputClass
              )}
              {...rest}
            />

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

ReactHookTextInput.displayName = 'ReactHookTextInput';
export default ReactHookTextInput;
