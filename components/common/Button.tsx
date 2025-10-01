import Link from 'next/link';
import { ButtonProps } from '@/types';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-bold transition-all duration-300 rounded-lg';

  const variants = {
    primary: 'bg-[var(--burgundy)] text-white hover:bg-[var(--burgundy-dark)] active:scale-95',
    secondary: 'bg-[var(--black)] text-white hover:bg-[var(--gray-dark)] active:scale-95',
    outline: 'border-2 border-[var(--burgundy)] text-[var(--burgundy)] hover:bg-[var(--burgundy)] hover:text-white active:scale-95',
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-7 py-3.5 text-base',
    lg: 'px-9 py-4 text-base sm:text-lg',
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
