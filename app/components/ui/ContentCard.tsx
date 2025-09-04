'use client';

import { ReactNode } from 'react';

interface ContentCardProps {
  children: ReactNode;
  variant?: 'input' | 'output' | 'default';
  title?: string;
  className?: string;
}

export function ContentCard({
  children,
  variant = 'default',
  title,
  className = '',
}: ContentCardProps) {
  const baseClasses = 'bg-surface rounded-lg shadow-card p-lg border border-gray-200 transition-all duration-200';
  
  const variantClasses = {
    input: 'border-l-4 border-l-primary',
    output: 'border-l-4 border-l-accent bg-gradient-to-r from-surface to-blue-50',
    default: '',
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {title && (
        <h3 className="text-lg font-semibold text-text-primary mb-md">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}
