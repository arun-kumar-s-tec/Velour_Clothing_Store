import React from 'react';
import { cn } from '../../utils';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className }) => (
  <div className={cn('shimmer-bg rounded-none', className)} />
);

export const ProductCardSkeleton: React.FC = () => (
  <div className="group">
    <Skeleton className="aspect-[3/4] w-full mb-3" />
    <Skeleton className="h-3 w-20 mb-2" />
    <Skeleton className="h-4 w-3/4 mb-2" />
    <Skeleton className="h-4 w-1/2" />
  </div>
);
