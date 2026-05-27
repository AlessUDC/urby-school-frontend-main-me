import React from 'react';

export interface AvatarInitialsProps {
  firstName: string;
  lastName: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  className?: string;
}

const COLOR_PALETTES = [
  { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400' },
  { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400' },
  { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400' },
  { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400' },
  { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-400' },
  { bg: 'bg-pink-100 dark:bg-pink-900/30', text: 'text-pink-700 dark:text-pink-400' },
  { bg: 'bg-indigo-100 dark:bg-indigo-900/30', text: 'text-indigo-700 dark:text-indigo-400' },
  { bg: 'bg-teal-100 dark:bg-teal-900/30', text: 'text-teal-700 dark:text-teal-400' },
];

const SIZE_MAP = {
  sm: 'w-6 h-6 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
  custom: '',
};

// Generates a deterministic index based on the name string
const getColorIndex = (name: string): number => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % COLOR_PALETTES.length;
};

const AvatarInitials: React.FC<AvatarInitialsProps> = ({ 
  firstName, 
  lastName, 
  size = 'md', 
  className = '' 
}) => {
  const firstInitial = firstName ? firstName.charAt(0).toUpperCase() : '';
  const lastInitial = lastName ? lastName.charAt(0).toUpperCase() : '';
  
  const combinedName = `${firstName}${lastName}`;
  const colorPalette = COLOR_PALETTES[getColorIndex(combinedName)];
  const sizeClasses = SIZE_MAP[size];

  return (
    <div 
      className={`rounded-full flex items-center justify-center font-bold flex-shrink-0 transition-colors ${colorPalette.bg} ${colorPalette.text} ${sizeClasses} ${className}`}
      title={`${firstName} ${lastName}`}
    >
      {firstInitial}{lastInitial}
    </div>
  );
};

export default AvatarInitials;
