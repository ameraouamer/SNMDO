import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  border?: boolean;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
  border = true,
  hoverEffect = false,
}) => {
  const paddings = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-6',
  };

  return (
    <div
      className={`bg-[#161b27] rounded-xl shadow-card transition-all duration-200 ${
        border ? 'border border-white/[0.08]' : ''
      } ${
        hoverEffect ? 'hover:border-white/[0.16] hover:shadow-panel hover:-translate-y-0.5' : ''
      } ${paddings[padding]} ${className}`}
    >
      {children}
    </div>
  );
};
