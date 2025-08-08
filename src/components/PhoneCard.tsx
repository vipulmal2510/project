import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, Plus, ShoppingCart } from 'lucide-react';
import { formatIndianPrice } from '../lib/supabase';
import { useApp } from '../context/AppContext';

interface PhoneWithPrices {
  id: number;
  brand: string;
  model: string;
  slug: string;
  specifications: any;
  images: string[];
  launch_date: string;
  india_availability: boolean;
  launch_price_inr: number | null;
  rating: number | null;
  review_count: number | null;
  created_at: string;
  updated_at: string | null;
  prices: any[];
  lowest_price: number;
  highest_discount: number;
}

interface PhoneCardProps {
  phone: PhoneWithPrices;
  showCompareButton?: boolean;
}

const PhoneCard: React.FC<PhoneCardProps> = ({ phone, showCompareButton = true }) => {
  const { state, dispatch } = useApp();

  // Safety checks for phone data
  if (!phone || !phone.id) {
    return null;
  }

  const lowestPrice = phone.lowest_price;
  const discount = phone.highest_discount;
  const retailerCount = phone.prices?.length || 0;
  const phoneImage = phone.images?.[0] || '/placeholder-phone.jpg';
  const phoneSpecs = phone.specifications || {};

  const isInCompare = state.compareList.some(item => item.phone.id === phone.id.toString());

  const handleAddToCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isInCompare && state.compareList.length < 4) {
      dispatch({ type: 'ADD_TO_COMPARE', payload: phone });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-100">
      <Link to={`/phone/${phone.slug}`} className="block">
        <div className="relative">
          <img
            src={phoneImage}
            alt={`${phone.brand} ${phone.model}`}
            className="w-full h-48 object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg';
            }}
          />
          {discount > 0 && (
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
              {Math.round(discount)}% OFF
            </div>
          )}
          <button className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
            <Heart className="h-4 w-4 text-gray-400 hover:text-red-500" />
          </button>
        </div>

        <div className="p-4">
          <div className="mb-2">
            <h3 className="font-semibold text-gray-900 text-sm mb-1">
              {phone.brand} {phone.model}
            </h3>
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <Star className="h-3 w-3 text-yellow-400 fill-current" />
                <span className="text-xs text-gray-600 ml-1">{phone.rating || 4.2}</span>
              </div>
              <span className="text-xs text-gray-400">({phone.review_count || 100} reviews)</span>
            </div>
          </div>

          <div className="space-y-1 text-xs text-gray-600 mb-3">
            <div>{phoneSpecs.display || 'Display info'}</div>
            <div>{phoneSpecs.processor || 'Processor info'}</div>
            <div>{phoneSpecs.ram || 'RAM'} | {phoneSpecs.storage || 'Storage'}</div>
          </div>

          <div className="mb-3">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg text-navy">
                {lowestPrice > 0 ? formatIndianPrice(lowestPrice) : 'Price not available'}
              </span>
            </div>
            {retailerCount > 0 && (
              <div className="text-xs text-green-600 font-medium">
                Lowest price across {retailerCount} retailers
              </div>
            )}
          </div>
        </div>
      </Link>

      <div className="px-4 pb-4 space-y-2">
        {showCompareButton && (
          <button
            onClick={handleAddToCompare}
            disabled={isInCompare || state.compareList.length >= 4}
            className={`w-full flex items-center justify-center space-x-2 py-2 px-4 rounded text-sm font-medium transition-colors ${
              isInCompare 
                ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                : state.compareList.length >= 4
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-saffron text-white hover:bg-saffron-600'
            }`}
          >
            <Plus className="h-4 w-4" />
            <span className="font-hindi">
              {isInCompare ? 'Added to Compare' : 'Compare करो'}
            </span>
          </button>
        )}
        
        <Link
          to={`/phone/${phone.slug}`}
          className="w-full flex items-center justify-center space-x-2 py-2 px-4 border border-navy text-navy rounded hover:bg-navy hover:text-white transition-colors text-sm font-medium"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>View Prices</span>
        </Link>
      </div>
    </div>
  );
};

export default PhoneCard;