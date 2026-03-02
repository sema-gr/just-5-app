import type { ButtonHTMLAttributes } from 'react';
import cls from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
}

export function Button(props: ButtonProps) {
    const { variant = 'primary', children, className, ...rest } = props;

    return (
        <button
            className={`${cls.button} ${cls[variant]} ${className ?? ''}`}
            {...rest}
        >
            {children}
        </button>
    );
}
