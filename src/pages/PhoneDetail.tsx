import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, BarChart3, Bell, ExternalLink, Shield, Truck, RotateCcw } from 'lucide-react';
import { usePhone } from '../hooks/usePhones';
import { formatIndianPrice } from '../lib/supabase';
import { useApp } from '../context/AppContext';

const PhoneDetail = () => {
  const { slug } = useParams();
  const { state, dispatch } = useApp();
  const [selectedTab, setSelectedTab] = useState('specs');
  const [showPriceAlert, setShowPriceAlert] = useState(false);
  const [alertPrice, setAlertPrice] = useState('');
  const [alertEmail, setAlertEmail] = useState('');

  const { phone, loading, error } = usePhone(slug || '');
  
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-saffron mx-auto mb-4"></div>
          <p className="text-gray-600">Loading phone details...</p>
        </div>
      </div>
    );
  }

  if (error || !phone) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Phone not found'}</p>
          <Link to="/phones" className="text-saffron hover:text-saffron-600">
            ← Back to phones
          </Link>
        </div>
      </div>
    );
  }

  const isInCompare = state.compareList.some(item => item.phone.id === phone.id.toString());

  const handleAddToCompare = () => {
    if (!isInCompare && state.compareList.length < 4) {
      dispatch({ type: 'ADD_TO_COMPARE', payload: phone });
    }
  };

  const handlePriceAlert = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!alertPrice || !alertEmail) {
      alert('Please fill in all required fields');
      return;
    }

    // Simulate price alert creation
    setShowPriceAlert(false);
    setAlertPrice('');
    setAlertEmail('');
    alert('Price alert set successfully! आपको price drop की notification मिलेगी।');
  };

  const tabs = [
    { id: 'specs', label: 'Specifications', labelHindi: 'स्पेसिफिकेशन' },
    { id: 'prices', label: 'Price Comparison', labelHindi: 'Price Compare करो' },
    { id: 'reviews', label: 'Reviews', labelHindi: 'Reviews' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Breadcrumb */}
      <nav className="text-sm mb-6">
        <Link to="/" className="text-saffron hover:text-saffron-600">Home</Link>
        <span className="mx-2 text-gray-400">/</span>
        <Link to="/phones" className="text-saffron hover:text-saffron-600">Phones</Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-gray-600">{phone.brand} {phone.model}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Phone Image and Gallery */}
        <div>
          <div className="bg-white rounded-lg p-8 shadow-sm border">
            <img
              src={phone.images?.[0] || phone.image}
              alt={`${phone.brand} ${phone.model}`}
              className="w-full max-w-md mx-auto h-96 object-cover rounded-lg"
            />
          </div>
        </div>

        {/* Phone Details */}
        <div>
          <div className="bg-white rounded-lg p-6 shadow-sm border">
            <div className="mb-4">
              <h1 className="text-2xl lg:text-3xl font-bold text-navy mb-2">
                {phone.brand} {phone.model}
              </h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(4.2) 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    4.2 (100 reviews)
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-3xl font-bold text-navy">{formatIndianPrice(phone.lowest_price)}</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                    Lowest Price
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Compared across {phone.prices.length} retailers • Updated just now
                </p>
              </div>

              {/* Key Highlights */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Key Highlights</h3>
                <div className="grid grid-cols-2 gap-2">
                  {(phone.specifications.colors || phone.highlights || []).slice(0, 4).map((item, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-saffron rounded-full mr-2"></div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleAddToCompare}
                  disabled={isInCompare || state.compareList.length >= 4}
                  className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                    isInCompare 
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : state.compareList.length >= 4
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-saffron text-white hover:bg-saffron-600'
                  }`}
                >
                  <BarChart3 className="h-4 w-4" />
                  <span className="font-hindi">
                    {isInCompare ? 'Added to Compare' : 'Compare करो'}
                  </span>
                </button>

                <button
                  onClick={() => setShowPriceAlert(true)}
                  className="w-full flex items-center justify-center space-x-2 py-3 px-4 border border-navy text-navy rounded-lg hover:bg-navy hover:text-white transition-colors font-medium"
                >
                  <Bell className="h-4 w-4" />
                  <span className="font-hindi">Set Price Alert करो</span>
                </button>

                <button className="w-full flex items-center justify-center space-x-2 py-2 px-4 text-gray-600 hover:text-saffron transition-colors">
                  <Heart className="h-4 w-4" />
                  <span>Add to Wishlist</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  selectedTab === tab.id
                    ? 'border-saffron text-saffron'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {selectedTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-lg mb-4">Technical Specifications</h3>
                <dl className="space-y-3">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Display</dt>
                    <dd className="font-medium">{phone.specifications.display}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Processor</dt>
                    <dd className="font-medium">{phone.specifications.processor}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">RAM</dt>
                    <dd className="font-medium">{phone.specifications.ram}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Storage</dt>
                    <dd className="font-medium">{phone.specifications.storage}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Camera</dt>
                    <dd className="font-medium">{phone.specifications.camera}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Battery</dt>
                    <dd className="font-medium">{phone.specifications.battery}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Operating System</dt>
                    <dd className="font-medium">{phone.specifications.os}</dd>
                  </div>
                </dl>
              </div>
              
              <div>
                <h3 className="font-semibold text-lg mb-4">Launch Information</h3>
                <dl className="space-y-3">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Launch Date</dt>
                    <dd className="font-medium">{new Date(phone.launch_date).toLocaleDateString('en-IN')}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Launch Price</dt>
                    <dd className="font-medium">{formatIndianPrice(phone.launch_price_inr || phone.lowest_price)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Availability</dt>
                    <dd className={`font-medium ${phone.india_availability ? 'text-green-600' : 'text-red-600'}`}>
                      {phone.india_availability ? 'Available' : 'Out of Stock'}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}

          {selectedTab === 'prices' && (
            <div>
              <h3 className="font-semibold text-lg mb-4 font-hindi">Price Compare करो</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Retailer</th>
                      <th className="text-left py-3 px-4">Current Price</th>
                      <th className="text-left py-3 px-4">Savings</th>
                      <th className="text-left py-3 px-4">Stock</th>
                      <th className="text-left py-3 px-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {phone.prices.map(price => {
                      return (
                        <tr key={price.id} className="border-b hover:bg-gray-50">
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-3">
                              <img 
                                src={price.retailer.logo_url || ''} 
                                alt={price.retailer.display_name}
                                className="w-8 h-8 object-cover rounded"
                              />
                              <div>
                                <div className="font-medium">{price.retailer.display_name}</div>
                                <div className="text-sm text-gray-500">Indian Retailer</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="font-bold text-lg">{formatIndianPrice(price.current_price_inr)}</div>
                            {price.original_price_inr && price.original_price_inr > price.current_price_inr && (
                              <div className="text-sm text-gray-500 line-through">
                                {formatIndianPrice(price.original_price_inr)}
                              </div>
                            )}
                          </td>
                          <td className="py-4 px-4">
                            {price.discount_percent && price.discount_percent > 0 ? (
                              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                                {Math.round(price.discount_percent)}% OFF
                              </span>
                            ) : (
                              <span className="text-gray-400">No discount</span>
                            )}
                          </td>
                          <td className="py-4 px-4">
                            <span className={`px-2 py-1 rounded text-sm ${
                              price.availability_status === 'in_stock'
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {price.availability_status === 'in_stock' ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <a
                              href={price.retailer.base_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center space-x-1 bg-saffron text-white px-4 py-2 rounded hover:bg-saffron-600 transition-colors text-sm"
                            >
                              <span>Buy करो</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span className="text-sm text-blue-800">Secure payment gateway</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                  <Truck className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-green-800">Free delivery available</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
                  <RotateCcw className="h-5 w-5 text-purple-600" />
                  <span className="text-sm text-purple-800">Easy return policy</span>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'reviews' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-lg">User Reviews</h3>
                <button className="bg-saffron text-white px-4 py-2 rounded hover:bg-saffron-600 transition-colors font-hindi">
                  Review लिखो
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="text-center py-8">
                  <p className="text-gray-600">No reviews yet. Be the first to review this phone!</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Price Alert Modal */}
      {showPriceAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="font-semibold text-lg mb-4 font-hindi">
              Set Price Alert करो
            </h3>
            <form onSubmit={handlePriceAlert} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Target Price (₹)</label>
                <input
                  type="number"
                  value={alertPrice}
                  onChange={(e) => setAlertPrice(e.target.value)}
                  placeholder="Enter your target price"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron focus:border-transparent"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Current lowest price: {formatIndianPrice(phone.lowest_price)}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  value={alertEmail}
                  onChange={(e) => setAlertEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron focus:border-transparent"
                  required
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="flex-1 bg-saffron text-white py-2 px-4 rounded-lg hover:bg-saffron-600 transition-colors font-hindi"
                >
                  Alert Set करो
                </button>
                <button
                  type="button"
                  onClick={() => setShowPriceAlert(false)}
                  className="flex-1 border border-gray-300 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhoneDetail;