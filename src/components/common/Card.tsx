import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: boolean;
}

export default function Card({ children, className = '', padding = true }: CardProps) {
  return (
    <div
      className={`bg-white rounded-[20px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100 
        ${padding ? 'p-6' : ''} transition-shadow duration-200 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] ${className}`}
    >
      {children}
    </div>
  );
}
