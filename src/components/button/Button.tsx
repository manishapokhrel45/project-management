import React, { type PropsWithChildren } from 'react';
import { twMerge } from 'tailwind-merge';

import { tv } from 'tailwind-variants';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'danger' | 'primary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}
// TODO: Remove hardcoded colors and replace with theme variables.
const iconButtonStyles = tv({
  base: 'inline-flex items-center justify-center rounded  transition duration-300',
  variants: {
    variant: {
      default: 'bg-[#3A86FF] hover:bg-blue-700 text-black ',
      danger: 'bg-red-100 text-red-700 ',
      primary: 'bg-gray-500 text-white  ',
    },
    size: {
      sm: 'p-1',
      md: 'p-2',
      lg: 'p-3',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

export const Button = (props: PropsWithChildren<ButtonProps>) => {
  const { variant, size, className, children, ...rest } = props;

  const classNames = twMerge(iconButtonStyles({ variant, size }), className);

  return (
    <button type='button' className={classNames} {...rest}>
      {children}
    </button>
  );
};
