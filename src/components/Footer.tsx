import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-navy text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="bg-saffron p-2 rounded-lg">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white text-lg leading-tight">Phone Compare</span>
                <span className="font-hindi font-bold text-saffron text-sm leading-tight">करो</span>
              </div>
            </Link>
            <p className="text-gray-300 text-sm mb-4">
              भारत का सबसे बेहतरीन phone comparison platform. Compare करो, Save करो!
            </p>
            <p className="text-xs text-gray-400">
              स्मार्ट Shopping करो with Phone Compare करो
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-gray-300 hover:text-saffron transition-colors">Home</Link></li>
              <li><Link to="/phones" className="text-gray-300 hover:text-saffron transition-colors">All Phones</Link></li>
              <li><Link to="/compare" className="text-gray-300 hover:text-saffron transition-colors">Compare करो</Link></li>
              <li><Link to="/deals" className="text-gray-300 hover:text-saffron transition-colors">Best Deals करो</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-saffron transition-colors">About करो</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/phones?brand=apple" className="text-gray-300 hover:text-saffron transition-colors">Apple iPhones</Link></li>
              <li><Link to="/phones?brand=samsung" className="text-gray-300 hover:text-saffron transition-colors">Samsung Galaxy</Link></li>
              <li><Link to="/phones?brand=oneplus" className="text-gray-300 hover:text-saffron transition-colors">OnePlus</Link></li>
              <li><Link to="/phones?brand=xiaomi" className="text-gray-300 hover:text-saffron transition-colors">Xiaomi</Link></li>
              <li><Link to="/phones?price=budget" className="text-gray-300 hover:text-saffron transition-colors">Budget Phones</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact करो</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-saffron" />
                <span className="text-gray-300">support@phonecomparekaro.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-saffron" />
                <span className="text-gray-300">+91 12345-67890</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-saffron" />
                <span className="text-gray-300">Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © 2024 Phone Compare करो. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0 text-sm">
              <Link to="/privacy" className="text-gray-400 hover:text-saffron transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-gray-400 hover:text-saffron transition-colors">Terms of Service</Link>
              <Link to="/contact" className="text-gray-400 hover:text-saffron transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;