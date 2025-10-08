interface ToggleProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    size?: 'sm' | 'md';
  }
  
  export const Toggle: React.FC<ToggleProps> = ({ checked, onChange, size = 'md' }) => {
    const sizeClasses = size === 'sm' ? 'w-8 h-4' : 'w-11 h-6';
    const thumbClasses = size === 'sm' ? 'w-3 h-3' : 'w-5 h-5';
  
    return (
      <button
        type="button"
        className={`${sizeClasses} ${
          checked ? 'bg-green-500' : 'bg-gray-200'
        } relative inline-flex shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2`}
        onClick={() => onChange(!checked)}
      >
        <span
          className={`${thumbClasses} ${
            checked ? (size === 'sm' ? 'translate-x-4' : 'translate-x-5') : 'translate-x-0'
          } inline-block transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
        />
      </button>
    );
  };