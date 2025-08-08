import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, SlidersHorizontal } from 'lucide-react';
import PhoneCard from '../components/PhoneCard';
import { usePhones, useBrands } from '../hooks/usePhones';
import { PhoneService } from '../services/phoneService';

const PhoneList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filteredPhones, setFilteredPhones] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  
  // Filter states
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 150000]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('popularity');

  const searchQuery = searchParams.get('search') || '';
  const brandParam = searchParams.get('brand') || '';

  const { phones } = usePhones();
  const { brands } = useBrands();
  
  // Apply filters and search
  React.useEffect(() => {
    const applyFilters = async () => {
      if (loading) return; // Don't filter while still loading
      
      setLoading(true);
      
      try {
        let result = phones;
        
        // Search filter
        if (searchQuery) {
          result = await PhoneService.searchPhones(searchQuery);
        }
        
        // Brand filter
        const brandsToFilter = selectedBrands.length > 0 ? selectedBrands : (brandParam ? [brandParam] : []);
        if (brandsToFilter.length > 0) {
          result = result.filter(phone => brandsToFilter.includes(phone.brand));
        }
        
        // Price filter
        result = result.filter(phone => 
          phone.lowest_price >= priceRange[0] && phone.lowest_price <= priceRange[1]
        );
        
        // Sort phones
        switch (sortBy) {
          case 'price_low':
            result.sort((a, b) => a.lowest_price - b.lowest_price);
            break;
          case 'price_high':
            result.sort((a, b) => b.lowest_price - a.lowest_price);
            break;
          case 'latest':
            result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
            break;
          default: // popularity
            result.sort((a, b) => b.prices.length - a.prices.length);
        }
        
        setFilteredPhones(result);
      } catch (error) {
        console.error('Error filtering phones:', error);
        setFilteredPhones([]);
      } finally {
        setLoading(false);
      }
    };

    // Debounce the filtering to prevent excessive re-renders
    const timer = setTimeout(() => {
      if (phones.length > 0) {
        applyFilters();
      }
    }, 300);
    
    return () => clearTimeout(timer);
  }, [phones, searchQuery, selectedBrands, brandParam, priceRange, sortBy, loading]);

  // Initialize brand filter from URL
  React.useEffect(() => {
    if (brandParam && !selectedBrands.includes(brandParam)) {
      setSelectedBrands([brandParam]);
    }
  }, [brandParam]);

  // Features to filter by
  const features = ['5G', '120Hz Display', 'Wireless Charging', 'Fast Charging', 'Multiple Cameras'];


  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setPriceRange([0, 150000]);
    setSelectedFeatures([]);
    setSortBy('popularity');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-navy mb-2">
            {searchQuery ? (
              <>Search Results for "{searchQuery}"</>
            ) : (
              <>All Phones</>
            )}
          </h1>
          <p className="text-gray-600">
            Showing {filteredPhones.length} phones | Latest prices from Indian retailers
          </p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          {/* View Mode Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron focus:border-transparent"
          >
            <option value="popularity">Most Popular</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="latest">Latest First</option>
          </select>

          {/* Filters Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-saffron text-white rounded-lg hover:bg-saffron-600 transition-colors lg:hidden"
          >
            <Filter className="h-4 w-4" />
            <span className="font-hindi">Filter करो</span>
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Filters Sidebar */}
        <div className={`lg:block ${showFilters ? 'block' : 'hidden'} w-full lg:w-64 flex-shrink-0`}>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-navy flex items-center">
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
              </h3>
              <button
                onClick={clearFilters}
                className="text-sm text-saffron hover:text-saffron-600"
              >
                Clear All
              </button>
            </div>

            {/* Brand Filter */}
            <div className="mb-6">
              <h4 className="font-medium mb-3">
                <span className="font-english">Brand </span>
                <span className="font-hindi">चुनो</span>
              </h4>
              <div className="space-y-2">
                {brands.map(brand => (
                  <label key={brand} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandChange(brand)}
                      className="rounded border-gray-300 text-saffron focus:ring-saffron"
                    />
                    <span className="ml-2 text-sm">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h4 className="font-medium mb-3">Price Range (₹)</h4>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="150000"
                  step="5000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>₹{priceRange[0].toLocaleString('en-IN')}</span>
                  <span>₹{priceRange[1].toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Quick Price Filters */}
            <div className="mb-6">
              <h4 className="font-medium mb-3">Quick Filters</h4>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { label: 'Under ₹15K', range: [0, 15000] },
                  { label: '₹15K - ₹30K', range: [15000, 30000] },
                  { label: '₹30K - ₹50K', range: [30000, 50000] },
                  { label: '₹50K - ₹1L', range: [50000, 100000] },
                  { label: 'Above ₹1L', range: [100000, 150000] }
                ].map(filter => (
                  <button
                    key={filter.label}
                    onClick={() => setPriceRange(filter.range)}
                    className={`text-left py-2 px-3 rounded text-sm transition-colors ${
                      priceRange[0] === filter.range[0] && priceRange[1] === filter.range[1]
                        ? 'bg-saffron text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Phone Grid/List */}
        <div className="flex-1">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-saffron mx-auto mb-4"></div>
              <p className="text-gray-600">Loading phones...</p>
            </div>
          ) : filteredPhones.length > 0 ? (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {filteredPhones.map(phone => (
                <PhoneCard key={phone.id} phone={phone} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <SlidersHorizontal className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No phones found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your filters or search terms</p>
              <button
                onClick={clearFilters}
                className="bg-saffron text-white px-6 py-2 rounded-lg hover:bg-saffron-600 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhoneList;