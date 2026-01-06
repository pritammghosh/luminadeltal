import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white' | 'dark';
  fullWidth?: boolean;
  withArrow?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  withArrow = false,
  className = '', 
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-4 transition-all duration-300 ease-out text-sm font-semibold tracking-wide rounded-full focus:outline-none overflow-hidden group active:scale-95";
  
  const variants = {
    primary: "bg-primary-blue text-white hover:bg-primary-blue/90 shadow-lg shadow-primary-blue/20",
    dark: "bg-[#1A1A1A] text-white hover:bg-black shadow-lg", // New variant for the reference style
    secondary: "bg-secondary text-white hover:bg-secondary/90 shadow-md",
    white: "bg-white text-primary hover:bg-surface shadow-md border border-gray-100",
    outline: "bg-transparent text-primary border-2 border-primary/20 hover:border-primary hover:bg-primary/5",
    ghost: "bg-transparent text-primary hover:bg-primary/5"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      <span className="flex items-center gap-2">
        {children}
        {withArrow && <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
      </span>
    </button>
  );
};