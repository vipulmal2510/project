import React from 'react';
import { Shield, Users, TrendingUp, Heart, Award, Globe, Phone, Mail } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Shield,
      title: 'Trusted Platform',
      titleHindi: 'विश्वसनीय प्लेटफॉर्म',
      description: 'Verified prices from authentic Indian retailers with real-time updates'
    },
    {
      icon: TrendingUp,
      title: 'Best Prices',
      titleHindi: 'बेस्ट कीमतें',
      description: 'Compare prices across 20+ retailers to ensure you get the best deal'
    },
    {
      icon: Users,
      title: '10M+ Users',
      titleHindi: '1 करोड़+ उपयोगकर्ता',
      description: 'Trusted by millions of Indians for smart smartphone shopping'
    },
    {
      icon: Heart,
      title: 'Made for India',
      titleHindi: 'भारत के लिए बनाया',
      description: 'Designed specifically for Indian market with local language support'
    }
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      roleHindi: 'फाउंडर और सीईओ',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200',
      description: 'Ex-Flipkart executive with 12+ years in Indian e-commerce'
    },
    {
      name: 'Priya Sharma',
      role: 'CTO',
      roleHindi: 'सीटीओ',
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=200',
      description: 'Former Google engineer specializing in price comparison algorithms'
    },
    {
      name: 'Arjun Patel',
      role: 'Head of Partnerships',
      roleHindi: 'पार्टनरशिप हेड',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=200',
      description: 'Built relationships with 50+ Indian retailers across the country'
    }
  ];

  const stats = [
    { number: '10M+', label: 'Happy Users', labelHindi: 'खुश उपयोगकर्ता' },
    { number: '500+', label: 'Phone Models', labelHindi: 'फोन मॉडल्स' },
    { number: '20+', label: 'Retail Partners', labelHindi: 'रिटेल पार्टनर' },
    { number: '₹100Cr+', label: 'Money Saved', labelHindi: 'पैसे बचाए' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-navy via-navy-800 to-saffron text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="font-english">About Phone Compare </span>
            <span className="font-hindi text-saffron">करो</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            भारत का सबसे बेहतरीन smartphone comparison platform
          </p>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            We're on a mission to help Indians make smarter smartphone purchases by providing 
            transparent price comparisons, authentic reviews, and real-time deal alerts.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-navy mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy mb-6">
                <span className="font-english">Our Mission </span>
                <span className="font-hindi text-saffron">करो</span>
              </h2>
              <p className="text-gray-700 text-lg mb-6">
                In a country where smartphones are often the primary gateway to digital life, 
                we believe every Indian deserves to make an informed purchasing decision. 
                Phone Compare करो was born from the frustration of endless research across 
                multiple websites, confusing prices, and hidden deals.
              </p>
              <p className="text-gray-700 text-lg">
                We've simplified the entire process into one comprehensive platform where 
                you can compare, analyze, and buy with confidence. Our Hindi-English interface 
                ensures accessibility for all Indians, regardless of their preferred language.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center p-6 bg-white rounded-lg shadow-sm border">
                    <Icon className="h-8 w-8 text-saffron mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy mb-4">
              <span className="font-english">Meet Our </span>
              <span className="font-hindi text-saffron">Team करो</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Passionate Indians building technology for Indians
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                <p className="text-saffron font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy mb-4">
              <span className="font-english">Why Choose </span>
              <span className="font-hindi text-saffron">करो</span>
            </h2>
            <p className="text-gray-600 text-lg">
              What makes us different from other comparison platforms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-saffron-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-saffron" />
              </div>
              <h3 className="font-semibold text-lg mb-2">India-First Approach</h3>
              <p className="text-gray-600">
                Built specifically for Indian market with local retailers, pricing in INR, 
                and festival deal tracking.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-navy-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-navy" />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                <span className="font-english">Verified </span>
                <span className="font-hindi">करो</span>
              </h3>
              <p className="text-gray-600">
                All prices and deals verified by our team. Only authentic retailers 
                with genuine reviews are featured.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">User-Centric Design</h3>
              <p className="text-gray-600">
                Every feature designed based on real user feedback from Indian smartphone buyers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-r from-saffron to-orange-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">
            <span className="font-english">Get in Touch </span>
            <span className="font-hindi">करो</span>
          </h2>
          <p className="text-xl mb-8">
            Have questions, suggestions, or want to partner with us?
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-center justify-center space-x-3">
              <Mail className="h-5 w-5" />
              <span>support@phonecomparekaro.in</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Phone className="h-5 w-5" />
              <span>+91 12345-67890</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-saffron px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Contact Support
            </button>
            <button className="bg-navy text-white px-8 py-3 rounded-lg font-semibold hover:bg-navy-600 transition-colors">
              Partnership Inquiry
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;