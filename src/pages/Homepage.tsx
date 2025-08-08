import React from 'react';
import { Link } from 'react-router-dom';
import { Search, TrendingUp, Zap, Shield, Star } from 'lucide-react';
import PhoneCard from '../components/PhoneCard';
import { usePhones } from '../hooks/usePhones';

const Homepage = () => {
  const { phones, loading } = usePhones();
  
  // Get featured phones (by lowest price)
  const featuredPhones = React.useMemo(() => {
    if (!phones || phones.length === 0) return [];
    return phones
      .filter(phone => phone.lowest_price > 0)
      .sort((a, b) => a.lowest_price - b.lowest_price)
      .slice(0, 6);
  }, [phones]);

  // Get trending phones (by highest discount)
  const trendingPhones = React.useMemo(() => {
    if (!phones || phones.length === 0) return [];
    return phones
      .filter(phone => phone.highest_discount > 0)
      .sort((a, b) => b.highest_discount - a.highest_discount)
      .slice(0, 4);
  }, [phones]);

  // Memoize deals calculation
  const topDeals = React.useMemo(() => {
    if (!phones || phones.length === 0) return [];
    return phones
      .filter(phone => phone.highest_discount > 0)
      .sort((a, b) => b.highest_discount - a.highest_discount)
      .slice(0, 3);
  }, [phones]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-saffron mx-auto mb-4"></div>
          <p className="text-gray-600">Loading phones...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-navy via-navy-800 to-saffron text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="font-english">Phone Compare </span>
            <span className="font-hindi text-saffron">करो</span>
          </h1>
          <p className="text-xl md:text-2xl mb-2 font-english">
            Compare करो, Save करो
          </p>
          <p className="text-lg mb-8 text-gray-200 font-hindi">
            स्मार्ट Shopping करो - भारत का सबसे बेहतरीन phone comparison platform
          </p>
          
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search करो your dream phone..."
                className="w-full px-6 py-4 text-gray-900 rounded-lg text-lg focus:ring-4 focus:ring-saffron-300 focus:outline-none"
              />
              <button className="absolute right-2 top-2 bg-saffron hover:bg-saffron-600 text-white px-6 py-2 rounded transition-colors">
                <Search className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg">
              <Shield className="h-4 w-4" />
              <span>Trusted by 10M+ Indians</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg">
              <TrendingUp className="h-4 w-4" />
              <span>Latest Prices</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg">
              <Zap className="h-4 w-4" />
              <span>Instant Alerts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Deals */}
      <section className="py-12 bg-gradient-to-r from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-navy mb-2">
              <span className="font-hindi">बेस्ट Deals </span>
              <span className="font-english">करो</span>
            </h2>
            <p className="text-gray-600">Today's hottest smartphone deals in India</p>
          </div>

          {/* Show top 3 phones with highest discounts as deals */}
          {topDeals.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {topDeals.map((phone) => (
                  <div key={phone.id} className="bg-white rounded-lg p-6 shadow-lg border-l-4 border-saffron">
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                        HOT DEAL
                      </span>
                      <span className="text-xs text-gray-500">Limited time</span>
                    </div>
                    <h3 className="font-semibold text-navy mb-2">{phone.brand} {phone.model}</h3>
                    <p className="text-saffron font-bold text-lg mb-2">
                      {Math.round(phone.highest_discount)}% OFF
                    </p>
                    <p className="text-sm text-gray-600 mb-3">
                      Starting from ₹{phone.lowest_price.toLocaleString('en-IN')}
                    </p>
                    <Link 
                      to={`/phone/${phone.slug}`}
                      className="inline-flex items-center text-sm font-medium text-saffron hover:text-saffron-600 transition-colors"
                    >
                      View Deal करो →
                    </Link>
                  </div>
                ))}
            </div>
          )}

          <div className="text-center">
            <Link 
              to="/deals"
              className="inline-flex items-center bg-saffron text-white px-6 py-3 rounded-lg font-medium hover:bg-saffron-600 transition-colors"
            >
              <span className="font-hindi">All Deals देखो</span>
              <TrendingUp className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Phones */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-navy mb-2">Featured Phones</h2>
            <p className="text-gray-600">Popular choices for Indian smartphone buyers</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPhones.map((phone) => (
              <PhoneCard key={phone.id} phone={phone} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link 
              to="/phones"
              className="inline-flex items-center bg-navy text-white px-6 py-3 rounded-lg font-medium hover:bg-navy-600 transition-colors"
            >
              View All Phones
              <Search className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Phones */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-navy mb-2">
              <span className="font-english">Trending </span>
              <span className="font-hindi">करो</span>
            </h2>
            <p className="text-gray-600">Most searched phones this week</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingPhones.map((phone) => (
              <PhoneCard key={phone.id} phone={phone} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy mb-4">
              Why Phone Compare <span className="font-hindi text-saffron">करो</span>?
            </h2>
            <p className="text-gray-600 text-lg">स्मार्ट Shopping करो with India's most trusted platform</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-saffron-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-saffron" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Live Price Updates</h3>
              <p className="text-gray-600">Real-time prices from 20+ Indian retailers including Amazon, Flipkart, Croma</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-navy-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-navy" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Trusted Reviews</h3>
              <p className="text-gray-600">Verified buyer reviews and expert ratings for informed decisions</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                <span className="font-english">Price Alerts </span>
                <span className="font-hindi">करो</span>
              </h3>
              <p className="text-gray-600">Get notified via SMS/WhatsApp when your desired phone hits target price</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-saffron to-orange-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">
            <span className="font-english">Start Comparing </span>
            <span className="font-hindi">करो</span>
          </h2>
          <p className="text-xl mb-8">Join 10M+ Indians who save money on smartphones</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/phones"
              className="bg-white text-saffron px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Browse All Phones
            </Link>
            <Link 
              to="/compare"
              className="bg-navy text-white px-8 py-3 rounded-lg font-semibold hover:bg-navy-600 transition-colors"
            >
              <span className="font-hindi">Compare करो</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;