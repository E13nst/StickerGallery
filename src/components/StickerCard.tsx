import { useState } from 'react';
import { Heart, Download, Eye, MoreHorizontal } from 'lucide-react';
import CurrencyDisplay from './CurrencyDisplay';

interface StickerPack {
  id: string;
  title: string;
  author: {
    name: string;
    avatar: string;
  };
  preview: string;
  downloads: number;
  likes: number;
  stars: number;
  isLiked?: boolean;
  isDownloaded?: boolean;
}

interface StickerCardProps {
  pack: StickerPack;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

const StickerCard = ({ pack, onClick, size = 'md' }: StickerCardProps) => {
  const [isLiked, setIsLiked] = useState(pack.isLiked || false);
  const [likeCount, setLikeCount] = useState(pack.likes);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const sizeClasses = {
    sm: 'h-32',
    md: 'h-40',
    lg: 'h-48'
  };

  return (
    <div 
      className="sticker-card cursor-pointer group"
      onClick={onClick}
    >
      {/* Preview Image */}
      <div className={`relative ${sizeClasses[size]} bg-muted overflow-hidden`}>
        <img 
          src={pack.preview} 
          alt={pack.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
        
        {/* Like Button */}
        <button
          onClick={handleLike}
          className={`
            absolute top-2 right-2 p-1.5 rounded-full backdrop-blur-sm transition-all duration-200
            ${isLiked 
              ? 'bg-red-500 text-white' 
              : 'bg-white/20 text-white hover:bg-white/30'
            }
          `}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
        </button>

        {/* Download Status */}
        {pack.isDownloaded && (
          <div className="absolute top-2 left-2 p-1 rounded-full bg-success/90 text-success-foreground">
            <Download className="w-3 h-3" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="font-medium text-foreground text-sm line-clamp-1 mb-1">
          {pack.title}
        </h3>
        
        {/* Author */}
        <div className="flex items-center gap-2 mb-2">
          <img 
            src={pack.author.avatar} 
            alt={pack.author.name}
            className="w-5 h-5 rounded-full"
          />
          <span className="text-xs text-muted-foreground truncate">
            {pack.author.name}
          </span>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Heart className="w-3 h-3" />
              <span>{likeCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <Download className="w-3 h-3" />
              <span>{pack.downloads}</span>
            </div>
          </div>
          
          <CurrencyDisplay type="stars" amount={pack.stars} size="sm" />
        </div>
      </div>
    </div>
  );
};

export default StickerCard;