import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Heart, BarChart3, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { state } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/phones?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navItems = [
    { path: '/', label: 'Home', labelHindi: 'होम' },
    { path: '/phones', label: 'Phones', labelHindi: 'फ़ोन' },
    { path: '/compare', label: 'Compare करो', labelHindi: 'Compare करो' },
    { path: '/deals', label: 'Deals करो', labelHindi: 'Deals करो' },
    { path: '/about', label: 'About करो', labelHindi: 'About करो' }
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-saffron to-saffron-600 p-2 rounded-lg">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-navy text-lg leading-tight">Phone Compare</span>
              <span className="font-hindi font-bold text-saffron text-sm leading-tight">करो</span>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearch} className="w-full relative">
              <input
                type="text"
                placeholder="Search करो phones..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron focus:border-transparent font-english"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <button
                type="submit"
                className="absolute right-2 top-1.5 bg-saffron text-white px-3 py-1 rounded text-sm hover:bg-saffron-600 transition-colors"
              >
                Search
              </button>
            </form>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-saffron border-b-2 border-saffron'
                    : 'text-gray-700 hover:text-saffron'
                } ${item.label.includes('करो') ? 'font-hindi' : 'font-english'}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {state.compareList.length > 0 && (
              <Link
                to="/compare"
                className="relative p-2 text-gray-600 hover:text-saffron transition-colors"
              >
                <BarChart3 className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-saffron text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {state.compareList.length}
                </span>
              </Link>
            )}
            
            {/* User Menu */}
            <div className="hidden md:flex items-center space-x-2">
              <Link
                to="/dashboard"
                className="text-sm text-gray-600 hover:text-saffron transition-colors"
              >
                Dashboard
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search करो phones..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron focus:border-transparent"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <button
              type="submit"
              className="absolute right-2 top-1.5 bg-saffron text-white px-3 py-1 rounded text-sm hover:bg-saffron-600 transition-colors"
            >
              Search
            </button>
          </form>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-3">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'text-saffron bg-saffron-50'
                      : 'text-gray-700 hover:text-saffron'
                  } ${item.label.includes('करो') ? 'font-hindi' : 'font-english'}`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile Auth Menu */}
              <Link
                to="/dashboard"
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-saffron transition-colors font-english"
              >
                Dashboard
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;