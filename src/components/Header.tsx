import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Beranda' },
    { path: '/report', label: 'Lapor Barang Hilang' },
    { path: '/search', label: 'Cari Laporan' },
    { path: '/lost-items', label: 'Barang Tertinggal' },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
  {/* Logo */}
  <div className="h-14 rounded-lg overflow-hidden bg-white flex items-center justify-center">
    <img
      src="https://vignette.wikia.nocookie.net/logopedia/images/d/d2/Logo_Garuda_Indonesia.jpg/revision/latest?cb=20150813112548"
      alt="Garuda Indonesia logo"
      className="h-full w-full object-contain p-1"
      width="40"
      height="40"
      loading="eager"
      decoding="async"
      onError={(e) => {
        // fallback sederhana bila hotlink diblokir
        e.currentTarget.style.display = 'none';
        e.currentTarget.parentElement?.insertAdjacentHTML(
          'beforeend',
          '<span class="text-blue-700 font-semibold">GI</span>'
        );
      }}
    />
  </div>

  {/* Brand text */}
  <div className="leading-tight">
    <h1 className="text-xl font-bold text-blue-900">Garuda Indonesia</h1>
    <p className="text-sm text-gray-600">Lost &amp; Found</p>
  </div>
</Link>


          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-white">
            <nav className="py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;