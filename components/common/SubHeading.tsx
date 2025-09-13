// components/Heading.tsx
import React from 'react';

interface HeadingProps {
  text: string;
  className?: string;
  align?: 'left' | 'center';
}

const SubHeading: React.FC<HeadingProps> = ({ text, className = '', align = 'center' }) => {
  const alignmentClass = align === 'center' ? 'mx-auto' : '';

  return (
    <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold text-black-600 max-w-4xl mb-8 ${alignmentClass} ${className} text-${align}`}>
      {text}
    </h2>
  );
};

export default SubHeading;
