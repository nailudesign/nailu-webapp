import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, className, variant = 'primary', size = 'md', ...props }) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-full font-serif font-bold transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-pop-pink text-white shadow-lg shadow-pop-pink/30 hover:shadow-pop-pink/40 hover:bg-pop-pink/90',
        secondary: 'bg-pop-sand text-[#44403C] border border-pop-peach hover:bg-pop-peach',
        ghost: 'bg-transparent text-pop-pink hover:bg-pop-sand',
        outline: 'border-2 border-pop-pink text-pop-pink hover:bg-pop-sand',
        gradient_outline: 'bg-white text-[#44403C] border-2 border-pop-mauve hover:border-pop-pink hover:text-pop-pink',
    };

    const sizes = {
        sm: 'px-5 py-2 text-xs tracking-wider',
        md: 'px-8 py-3.5 text-sm tracking-wider',
        lg: 'px-10 py-4 text-base tracking-widest',
        icon: 'p-3',
    };

    return (
        <button
            className={twMerge(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
