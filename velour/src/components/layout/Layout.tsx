import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Toast } from '../ui/Toast';

export const Layout: React.FC = () => {
  const location = useLocation();

  const hideLayout = location.pathname === '/login';

  return (
    <div className="min-h-screen flex flex-col bg-velour-cream">
      {!hideLayout && <Navbar />}

      <main className="flex-1">
        <Outlet />
      </main>

      {!hideLayout && <Footer />}

      <Toast />
    </div>
  );
};