import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs tracking-widest2 uppercase text-velour-mocha mb-4">404</p>
      <h1 className="font-display text-6xl md:text-8xl font-light text-velour-ink mb-4 leading-none">
        Lost in<br /><em>the wardrobe.</em>
      </h1>
      <p className="font-body text-velour-stone text-sm md:text-base max-w-sm mb-10 leading-relaxed">
        The page you're looking for has stepped out. Let us help you find something worth wearing instead.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <button onClick={() => navigate(-1)} className="btn-secondary">Go Back</button>
        <Link to="/" className="btn-primary">Return Home</Link>
        <Link to="/products" className="btn-ghost">Shop Collection</Link>
      </div>

      {/* Decorative */}
      <div className="mt-20 flex items-center gap-8 opacity-20 select-none pointer-events-none">
        {['Linen', 'Merino', 'Cashmere', 'Silk'].map(word => (
          <span key={word} className="font-display text-5xl font-light italic text-velour-stone">{word}</span>
        ))}
      </div>
    </div>
  );
};
