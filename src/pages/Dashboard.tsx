import React, { useState } from 'react';
import { Bell, Heart, BarChart3, Settings, Trash2, Edit3 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatIndianPrice } from '../lib/supabase';

const Dashboard = () => {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState('alerts');

  const tabs = [
    { id: 'alerts', label: 'Price Alerts', labelHindi: 'Price Alerts करो', icon: Bell },
    { id: 'wishlist', label: 'Wishlist', labelHindi: 'Wishlist', icon: Heart },
    { id: 'compare', label: 'Compare List', labelHindi: 'Compare List', icon: BarChart3 },
    { id: 'settings', label: 'Settings', labelHindi: 'Settings', icon: Settings }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy mb-2">
          <span className="font-english">My Dashboard </span>
          <span className="font-hindi text-saffron">करो</span>
        </h1>
        <p className="text-gray-600">
          Welcome back! Manage your price alerts, wishlist, and comparison preferences
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="bg-saffron-100 p-3 rounded-lg">
              <Bell className="h-6 w-6 text-saffron" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-navy">{state.priceAlerts.length}</div>
              <div className="text-sm text-gray-600">Active Alerts</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="bg-red-100 p-3 rounded-lg">
              <Heart className="h-6 w-6 text-red-500" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-navy">0</div>
              <div className="text-sm text-gray-600">Wishlist Items</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg">
              <BarChart3 className="h-6 w-6 text-blue-500" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-navy">{state.compareList.length}</div>
              <div className="text-sm text-gray-600">In Comparison</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-lg">
              <Settings className="h-6 w-6 text-green-500" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-navy">₹0</div>
              <div className="text-sm text-gray-600">Money Saved</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-saffron text-saffron'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'alerts' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold">
                  <span className="font-english">Price Alerts </span>
                  <span className="font-hindi text-saffron">करो</span>
                </h3>
                <button className="bg-saffron text-white px-4 py-2 rounded hover:bg-saffron-600 transition-colors text-sm">
                  Create Alert
                </button>
              </div>

              {state.priceAlerts.length > 0 ? (
                <div className="space-y-4">
                  {state.priceAlerts.map(alert => {
                    return (
                      <div key={alert.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div>
                            <h4 className="font-medium">Phone Alert</h4>
                            <p className="text-sm text-gray-600">
                              Target Price: {formatIndianPrice(alert.target_price_inr)}
                            </p>
                            <p className="text-xs text-gray-500">
                              Created: {new Date(alert.created_at).toLocaleDateString('en-IN')}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded text-xs ${
                            alert.isActive 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {alert.isActive ? 'Active' : 'Inactive'}
                          </span>
                          <button className="p-2 text-gray-400 hover:text-gray-600">
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-red-500">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No price alerts set</h4>
                  <p className="text-gray-600 mb-4">Create alerts to get notified when prices drop</p>
                  <button className="bg-saffron text-white px-6 py-2 rounded hover:bg-saffron-600 transition-colors">
                    Create Your First Alert
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="text-center py-12">
              <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-gray-900 mb-2">Your wishlist is empty</h4>
              <p className="text-gray-600 mb-4">Save phones you're interested in to your wishlist</p>
              <button className="bg-saffron text-white px-6 py-2 rounded hover:bg-saffron-600 transition-colors">
                Browse Phones
              </button>
            </div>
          )}

          {activeTab === 'compare' && (
            <div>
              <h3 className="text-lg font-semibold mb-6">Current Comparison List</h3>
              {state.compareList.length > 0 ? (
                <div className="space-y-4">
                  {state.compareList.map(item => (
                    <div key={item.phone.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img
                          src={item.phone.images?.[0] || item.phone.image}
                          alt={`${item.phone.brand} ${item.phone.model}`}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div>
                          <h4 className="font-medium">{item.phone.brand} {item.phone.model}</h4>
                          <p className="text-sm text-gray-600">
                            Added: {new Date(item.addedAt).toLocaleDateString('en-IN')}
                          </p>
                        </div>
                      </div>
                      
                      <button className="p-2 text-gray-400 hover:text-red-500">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  <div className="text-center mt-6">
                    <button className="bg-navy text-white px-6 py-2 rounded hover:bg-navy-600 transition-colors">
                      <span className="font-hindi">Compare करो</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No phones to compare</h4>
                  <p className="text-gray-600 mb-4">Add phones to compare their specs and prices</p>
                  <button className="bg-saffron text-white px-6 py-2 rounded hover:bg-saffron-600 transition-colors">
                    Browse Phones
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Account Settings</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Notification Preferences</h4>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-saffron focus:ring-saffron" />
                      <span className="ml-2 text-sm">Email notifications</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-saffron focus:ring-saffron" />
                      <span className="ml-2 text-sm">SMS notifications</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-saffron focus:ring-saffron" />
                      <span className="ml-2 text-sm">WhatsApp notifications</span>
                    </label>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Language Preference</h4>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-saffron focus:border-transparent">
                    <option value="en">English</option>
                    <option value="hi">हिंदी (Hindi)</option>
                    <option value="en-hi">English + हिंदी</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t">
                <button className="bg-saffron text-white px-6 py-2 rounded hover:bg-saffron-600 transition-colors">
                  Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;