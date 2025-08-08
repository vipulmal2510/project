import React from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, BarChart3 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatIndianPrice } from '../lib/supabase';

const Compare = () => {
  const { state, dispatch } = useApp();
  const { compareList } = state;

  const removeFromCompare = (phoneId: string) => {
    dispatch({ type: 'REMOVE_FROM_COMPARE', payload: phoneId });
  };

  const clearCompare = () => {
    dispatch({ type: 'CLEAR_COMPARE' });
  };

  const getPhonePrice = (phoneId: string) => {
    // This would need to be fetched from the database
    // For now, return a default price
    return 50000;
  };

  const specifications = [
    { key: 'display', label: 'Display', labelHindi: 'डिस्प्ले' },
    { key: 'processor', label: 'Processor', labelHindi: 'प्रोसेसर' },
    { key: 'ram', label: 'RAM', labelHindi: 'रैम' },
    { key: 'storage', label: 'Storage', labelHindi: 'स्टोरेज' },
    { key: 'camera', label: 'Camera', labelHindi: 'कैमरा' },
    { key: 'battery', label: 'Battery', labelHindi: 'बैटरी' },
    { key: 'os', label: 'Operating System', labelHindi: 'ऑपरेटिंग सिस्टम' }
  ];

  if (compareList.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="text-gray-400 mb-6">
            <BarChart3 className="h-24 w-24 mx-auto" />
          </div>
          <h1 className="text-3xl font-bold text-navy mb-4">
            <span className="font-hindi">Compare करो</span>
          </h1>
          <p className="text-gray-600 mb-8 text-lg">
            Add phones to compare their specifications, prices, and features side by side
          </p>
          <Link 
            to="/phones"
            className="inline-flex items-center bg-saffron text-white px-6 py-3 rounded-lg font-medium hover:bg-saffron-600 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Browse Phones
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-navy mb-2">
            <span className="font-hindi">Phone Compare करो</span>
          </h1>
          <p className="text-gray-600">
            Comparing {compareList.length} phone{compareList.length > 1 ? 's' : ''} side by side
          </p>
        </div>
        
        <div className="flex space-x-4">
          <Link 
            to="/phones"
            className="flex items-center space-x-2 px-4 py-2 border border-saffron text-saffron rounded-lg hover:bg-saffron hover:text-white transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add More</span>
          </Link>
          <button
            onClick={clearCompare}
            className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-x-auto">
        <div className="min-w-full">
          {/* Phone Headers */}
          <div className="grid gap-4 p-6 border-b bg-gray-50" 
               style={{ gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)` }}>
            <div></div>
            {compareList.map((item) => (
              <div key={item.phone.id} className="text-center">
                <div className="relative mb-4">
                  <img
                    src={item.phone.images?.[0] || item.phone.image}
                    alt={`${item.phone.brand} ${item.phone.model}`}
                    className="w-32 h-40 object-cover rounded-lg mx-auto"
                  />
                  <button
                    onClick={() => removeFromCompare(item.phone.id)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
                <h3 className="font-semibold text-sm mb-1">
                  {item.phone.brand} {item.phone.model}
                </h3>
                <p className="text-saffron font-bold">
                  {formatIndianPrice(getPhonePrice(parseInt(item.phone.id.toString())))}
                </p>
              </div>
            ))}
          </div>

          {/* Price Comparison */}
          <div className="grid gap-4 p-6 border-b" 
               style={{ gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)` }}>
            <div className="font-semibold text-gray-900">Price Comparison</div>
            {compareList.map((item) => (
              <div key={item.phone.id} className="text-center">
                <div className="text-lg font-bold text-navy mb-2">
                  {formatIndianPrice(getPhonePrice(parseInt(item.phone.id.toString())))}
                </div>
                <Link 
                  to={`/phone/${item.phone.slug}`}
                  className="text-xs bg-saffron text-white px-3 py-1 rounded hover:bg-saffron-600 transition-colors"
                >
                  View Prices
                </Link>
              </div>
            ))}
          </div>

          {/* Specifications Comparison */}
          {specifications.map((spec) => (
            <div key={spec.key} className="grid gap-4 p-6 border-b hover:bg-gray-50" 
                 style={{ gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)` }}>
              <div className="font-medium text-gray-900">{spec.label}</div>
              {compareList.map((item) => (
                <div key={item.phone.id} className="text-sm text-center">
                  {item.phone.specifications[spec.key as keyof typeof item.phone.specifications]}
                </div>
              ))}
            </div>
          ))}

          {/* Rating Comparison */}
          <div className="grid gap-4 p-6 border-b" 
               style={{ gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)` }}>
            <div className="font-medium text-gray-900">Rating & Reviews</div>
            {compareList.map((item) => (
              <div key={item.phone.id} className="text-center">
                <div className="text-lg font-bold text-yellow-500 mb-1">
                  ⭐ {item.phone.rating}
                </div>
                <div className="text-xs text-gray-600">
                  {item.phone.reviewCount} reviews
                </div>
              </div>
            ))}
          </div>

          {/* Key Highlights */}
          <div className="grid gap-4 p-6 border-b" 
               style={{ gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)` }}>
            <div className="font-medium text-gray-900">Key Highlights</div>
            {compareList.map((item) => (
              <div key={item.phone.id} className="text-sm">
                <ul className="space-y-1">
                  {item.phone.highlights.slice(0, 3).map((highlight, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-saffron rounded-full mr-2"></div>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="grid gap-4 p-6" 
               style={{ gridTemplateColumns: `200px repeat(${compareList.length}, 1fr)` }}>
            <div className="font-medium text-gray-900">Actions</div>
            {compareList.map((item) => (
              <div key={item.phone.id} className="space-y-2">
                <Link 
                  to={`/phone/${item.phone.slug}`}
                  className="block w-full bg-navy text-white text-center py-2 px-4 rounded hover:bg-navy-600 transition-colors text-sm"
                >
                  View Details
                </Link>
                <button
                  onClick={() => removeFromCompare(item.phone.id.toString())}
                  className="w-full border border-gray-300 text-gray-600 py-2 px-4 rounded hover:bg-gray-50 transition-colors text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add More Phones */}
      {compareList.length < 4 && (
        <div className="mt-8 text-center">
          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8">
            <Plus className="h-8 w-8 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Add More Phones to Compare
            </h3>
            <p className="text-gray-600 mb-4">
              You can compare up to {4 - compareList.length} more phone{4 - compareList.length > 1 ? 's' : ''}
            </p>
            <Link 
              to="/phones"
              className="inline-flex items-center bg-saffron text-white px-6 py-3 rounded-lg font-medium hover:bg-saffron-600 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              Browse Phones
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Compare;