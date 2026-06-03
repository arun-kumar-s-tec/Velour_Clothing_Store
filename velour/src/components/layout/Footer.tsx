import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-velour-ink text-velour-cream mt-24">
      {/* Main Footer */}
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h2 className="font-display text-3xl font-light tracking-widest2 mb-4">VELOUR</h2>
            <p className="font-body text-sm text-velour-stone leading-relaxed mb-6 max-w-xs">
              Premium fashion for the considered wardrobe. Crafted with intention, worn with confidence.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-velour-stone hover:text-velour-cream transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-velour-stone hover:text-velour-cream transition-colors" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-velour-stone hover:text-velour-cream transition-colors" aria-label="YouTube">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-mono text-xs tracking-widest uppercase text-velour-stone mb-5">Shop</h3>
            <ul className="flex flex-col gap-3">
              {['Men', 'Women', 'Accessories', 'New Arrivals', 'Best Sellers', 'Sale'].map(item => (
                <li key={item}>
                  <Link to={`/products?category=${item}`} className="font-body text-sm text-velour-stone hover:text-velour-cream transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-mono text-xs tracking-widest uppercase text-velour-stone mb-5">Help</h3>
            <ul className="flex flex-col gap-3">
              {['Size Guide', 'Shipping & Returns', 'Track Your Order', 'FAQs', 'Contact Us'].map(item => (
                <li key={item}>
                  <a href="#" className="font-body text-sm text-velour-stone hover:text-velour-cream transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-mono text-xs tracking-widest uppercase text-velour-stone mb-5">Company</h3>
            <ul className="flex flex-col gap-3">
              {['Our Story', 'Sustainability', 'Careers', 'Press', 'Wholesale'].map(item => (
                <li key={item}>
                  <a href="#" className="font-body text-sm text-velour-stone hover:text-velour-cream transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-velour-espresso">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-mono text-xs text-velour-stone">
            © 2024 Velour Fashion Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map(item => (
              <a key={item} href="#" className="font-mono text-xs text-velour-stone hover:text-velour-stone/70 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
