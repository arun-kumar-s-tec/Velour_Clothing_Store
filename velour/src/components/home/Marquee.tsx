import React from 'react';

interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({ items, reverse = false, className = '' }) => {
  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden border-y border-velour-sand py-4 ${className}`}>
      <div className={`flex whitespace-nowrap ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 px-6 font-display text-lg font-light italic text-velour-ink/60">
            {item}
            <span className="text-velour-mocha text-sm not-italic font-mono">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};
