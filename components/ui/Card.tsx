
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-white rounded-xl shadow-md p-4 md:p-6 ${className}`}>
      {children}
    </div>
  );
};

export default Card;

interface CardTitleProps {
    children: React.ReactNode;
    className?: string;
}

export const CardTitle: React.FC<CardTitleProps> = ({ children, className = '' }) => {
    return <h3 className={`text-lg font-semibold text-text-primary mb-4 ${className}`}>{children}</h3>
}

interface CardContentProps {
    children: React.ReactNode;
    className?: string;
}
export const CardContent: React.FC<CardContentProps> = ({ children, className = '' }) => {
    return <div className={className}>{children}</div>
}
