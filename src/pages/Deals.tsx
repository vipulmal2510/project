import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Tag, TrendingDown, Gift, ExternalLink, Filter } from 'lucide-react';
import { mockDeals, mockPhones, mockRetailers } from '../data/mockData';

const Deals = () => {
  const [selectedDealType, setSelectedDealType] = useState('all');
  
  const dealTypes = [
    { value: 'all', label: 'All Deals', labelHindi: 'सभी Deals' },
    { value: 'festival_offer', label: 'Festival Offers', labelHindi: 'त्योहार Offers' },
    { value: 'cashback', label: 'Cashback', labelHindi: 'Cashback' },
    { value: 'exchange', label: 'Exchange Offers', labelHindi: 'Exchange Offers' },
    { value: 'flash_sale', label: 'Flash Sales', labelHindi: 'Flash Sales' }
  ];

  const filteredDeals = selectedDealType === 'all' 
    ? mockDeals 
    : mockDeals.filter(deal => deal.dealType === selectedDealType);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getDealIcon = (dealType: string) => {
    switch (dealType) {
      case 'festival_offer':
        return '🎉';
      case 'cashback':
        return '💰';
      case 'exchange':
        return '🔄';
      case 'flash_sale':
        return '⚡';
      default:
        return '🏷️';
    }
  };

  const getDaysLeft = (validUntil: string) => {
    const today = new Date();
    const endDate = new Date(validUntil);
    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-navy mb-4">
          <span className="font-hindi text-saffron">बेस्ट Deals </span>
          <span className="font-english">करो</span>
        </h1>
        <p className="text-gray-600 text-lg">
          Save big on your favorite smartphones with exclusive Indian market deals
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-r from-saffron to-orange-500 text-white p-6 rounded-lg text-center">
          <div className="text-2xl font-bold mb-2">{mockDeals.length}</div>
          <div className="text-sm">Active Deals</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-lg text-center">
          <div className="text-2xl font-bold mb-2">₹50,000+</div>
          <div className="text-sm">Total Savings</div>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-6 rounded-lg text-center">
          <div className="text-2xl font-bold mb-2">6</div>
          <div className="text-sm">Partner Retailers</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-lg text-center">
          <div className="text-2xl font-bold mb-2">24/7</div>
          <div className="text-sm">Deal Updates</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg p-6 shadow-sm border mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Filter className="h-5 w-5 text-saffron" />
          <h3 className="font-semibold">Filter Deals</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {dealTypes.map(type => (
            <button
              key={type.value}
              onClick={() => setSelectedDealType(type.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedDealType === type.value
                  ? 'bg-saffron text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredDeals.map(deal => {
          const phone = mockPhones.find(p => p.id === deal.phoneId);
          const retailer = mockRetailers.find(r => r.id === deal.retailerId);
          const daysLeft = getDaysLeft(deal.validUntil);
          
          if (!phone || !retailer) return null;
          
          return (
            <div key={deal.id} className="bg-white rounded-lg shadow-lg border overflow-hidden hover:shadow-xl transition-shadow">
              {/* Deal Badge */}
              <div className="relative">
                <img
                  src={phone.image}
                  alt={`${phone.brand} ${phone.model}`}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                    <span className="mr-1">{getDealIcon(deal.dealType)}</span>
                    HOT DEAL
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium">
                  <Clock className="h-3 w-3 inline mr-1" />
                  {daysLeft > 0 ? `${daysLeft} days left` : 'Limited time'}
                </div>
              </div>

              <div className="p-6">
                {/* Phone Info */}
                <div className="mb-4">
                  <h3 className="font-bold text-lg text-navy mb-1">
                    {phone.brand} {phone.model}
                  </h3>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="mr-2">🏪</span>
                    <span>{retailer.name}</span>
                  </div>
                </div>

                {/* Deal Info */}
                <div className="mb-4">
                  <div className="mb-2">
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-bold">
                      Save ₹{deal.discountAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                  
                  <h4 className="font-semibold text-saffron mb-2">
                    {deal.title}
                  </h4>
                  
                  {deal.terms && (
                    <p className="text-xs text-gray-500 mb-3">{deal.terms}</p>
                  )}
                </div>

                {/* Key Specs */}
                <div className="mb-4 text-sm text-gray-600">
                  <div>{phone.specifications.display || 'Display info not available'}</div>
                  <div>{phone.specifications.processor || 'Processor info not available'}</div>
                  <div>{phone.specifications.ram || 'RAM'} | {phone.specifications.storage || 'Storage'}</div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <a
                    href={retailer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center space-x-2 bg-saffron text-white py-3 px-4 rounded-lg font-medium hover:bg-saffron-600 transition-colors"
                  >
                    <span className="font-hindi">Deal पाएं</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  
                  <Link
                    to={`/phone/${phone.id}`}
                    className="w-full flex items-center justify-center py-2 px-4 border border-navy text-navy rounded-lg hover:bg-navy hover:text-white transition-colors text-sm"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* No Deals Found */}
      {filteredDeals.length === 0 && (
        <div className="text-center py-12">
          <Tag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No deals found</h3>
          <p className="text-gray-600 mb-4">Try selecting a different deal type or check back later</p>
          <button
            onClick={() => setSelectedDealType('all')}
            className="bg-saffron text-white px-6 py-2 rounded-lg hover:bg-saffron-600 transition-colors"
          >
            View All Deals
          </button>
        </div>
      )}

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-navy to-indigo-800 text-white p-8 rounded-lg text-center">
        <h2 className="text-2xl font-bold mb-4">
          <span className="font-english">Never Miss a </span>
          <span className="font-hindi text-saffron">Deal करो</span>
        </h2>
        <p className="text-lg mb-6">
          Get instant notifications for the best smartphone deals in India
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-lg text-gray-900 flex-1"
          />
          <button className="bg-saffron hover:bg-saffron-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            <span className="font-hindi">Subscribe करो</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Deals;