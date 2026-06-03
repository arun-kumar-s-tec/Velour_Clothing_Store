import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: number;
  showCount?: boolean;
  count?: number;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  size = 12,
  showCount = false,
  count,
}) => {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(star => (
          <Star
            key={star}
            size={size}
            className={star <= Math.round(rating) ? 'fill-velour-gold text-velour-gold' : 'fill-velour-sand text-velour-sand'}
          />
        ))}
      </div>
      {showCount && count !== undefined && (
        <span className="font-body text-xs text-velour-stone ml-1">({count})</span>
      )}
    </div>
  );
};
