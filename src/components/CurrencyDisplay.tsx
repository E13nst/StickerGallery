import { Star, Gem } from 'lucide-react';

interface CurrencyDisplayProps {
  type: 'stars' | 'art-points';
  amount: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const CurrencyDisplay = ({ type, amount, className = '', size = 'md' }: CurrencyDisplayProps) => {
  const isStars = type === 'stars';
  const Icon = isStars ? Star : Gem;
  
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const formatAmount = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toLocaleString();
  };

  return (
    <div className={`
      inline-flex items-center gap-1.5 rounded-full font-medium transition-all duration-200
      ${isStars ? 'currency-display' : 'art-points-display'}
      ${sizeClasses[size]}
      ${className}
    `}>
      <Icon className={`${iconSizes[size]} ${isStars ? 'fill-current' : ''}`} />
      <span>{formatAmount(amount)}</span>
    </div>
  );
};

export default CurrencyDisplay;