interface AvatarProps {
    name: string;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
  }
  
  export const Avatar: React.FC<AvatarProps> = ({ name, size = 'md', className = '' }) => {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    
    const sizeClasses = {
      sm: 'w-8 h-8 text-xs',
      md: 'w-10 h-10 text-sm',
      lg: 'w-12 h-12 text-base'
    };
  
    const bgColors = [
      'bg-blue-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-red-500',
      'bg-orange-500'
    ];
  
    const colorIndex = name.charCodeAt(0) % bgColors.length;
    const bgColor = bgColors[colorIndex];
  
    return (
      <div className={`${sizeClasses[size]} ${bgColor} rounded-full flex items-center justify-center text-white font-medium ${className}`}>
        {initials}
      </div>
    );
  };