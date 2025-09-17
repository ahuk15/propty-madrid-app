import React, { useState, useEffect } from 'react';

const Icons = {
  Download: () => <span>⬇</span>,
  Play: () => <span>▶</span>,
  Check: () => <span>✓</span>,
  Home: () => <span>⌂</span>,
  Zap: () => <span>⚡</span>,
  Calculator: () => <span>⚏</span>,
  TrendingUp: () => <span>↗</span>,
  Database: () => <span>⚘</span>,
  Shield: () => <span>⚹</span>,
  FileText: () => <span>📄</span>,
  Chrome: () => <span>⊚</span>,
  MenuIcon: () => <span>☰</span>,
  X: () => <span>✕</span>,
  Star: () => <span>★</span>
};

// Supabase Configuration
const SUPABASE_URL = 'https://xsizfgtbjnybmcxiyeba.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhzaXpmZ3Riam55Ym1jeGl5ZWJhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM0MzY5MzcsImV4cCI6MjA2OTAxMjkzN30.0XFbRYjnaB3lMIekCdL81-Ar7Inb8fer0rQlu4tJCjY';

// Utility function for Supabase calls
const supabaseRequest = async (endpoint, data, method = 'POST') => {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP Error: ${response.status} - ${errorText}`);
    }

    return response;
  } catch (error) {
    console.error('Supabase Error:', error);
    throw error;
  }
};

// Function to save club member to Supabase
const saveClubMemberToSupabase = async (memberData) => {
  const clubData = {
    first_name: memberData.firstName,
    last_name: memberData.lastName,
    email: memberData.email,
    phone: memberData.phone || null,
    role: memberData.role,
    newsletter: memberData.newsletter,
    ip_address: null,
    user_agent: navigator.userAgent
  };

  return await supabaseRequest('club_propty_members', clubData);
};

// Manual Form Preview Component
const ManualFormPreview = () => {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full">
      <div className="flex items-center pb-4 border-b border-gray-200 mb-6">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center">
          <img
            src="https://github.com/ahuk15/propty/blob/main/Plain%20logo%20-%20500x500px%20(no%20background).png?raw=true"
            alt="Propty"
            className="w-8 h-8"
          />
        </div>
        <div className="ml-3">
          <h3 className="font-bold text-lg text-gray-900">Propty Form</h3>
          <p className="text-sm text-gray-500">Complete manual entry</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Property type *</label>
          <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-500">
            Apartment
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Area (m²) *</label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-500">
              65
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Price (€) *</label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-500">
              320,000
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">District *</label>
          <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-500">
            Madrid - Centro
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Personal contribution (€) *</label>
          <div className="bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 text-blue-700 font-medium">
            80,000
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-medium text-green-800 mb-2 flex items-center">
            <Icons.Calculator />
            <span className="ml-2">Automatic Calculations</span>
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-green-700">Property tax (IBI):</span>
              <span className="font-medium text-green-800">€832/year</span>
            </div>
            <div className="flex justify-between">
              <span className="text-green-700">Notary fees:</span>
              <span className="font-medium text-green-800">€8,000</span>
            </div>
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center">
          <Icons.Zap />
          <span className="ml-2">Analyze this listing</span>
        </button>
      </div>
    </div>
  );
};

// Dashboard Preview Component
const DashboardPreview = () => {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full transform hover:scale-105 transition-transform duration-300">
      <div className="space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-gray-200">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center">
            <img
              src="https://github.com/ahuk15/propty/blob/main/Plain%20logo%20-%20500x500px%20(no%20background).png?raw=true"
              alt="Propty"
              className="w-8 h-8"
            />
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Propty Analysis</h3>
            <p className="text-sm text-gray-500">Madrid Centro - Apartment 65m²</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { value: '5.8%', label: 'Net Return', color: 'text-green-600' },
            { value: '+€280', label: 'Monthly cash flow', color: 'text-green-600' },
            { value: '87/100', label: 'Propty Score', color: 'text-orange-500' },
            { value: '€320K', label: 'Purchase price', color: 'text-blue-600' }
          ].map((stat, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-4 text-center">
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <span className="text-green-700 font-semibold">Excellent investment</span>
        </div>
      </div>
    </div>
  );
};

// Browser Mockup Component
const BrowserMockup = () => {
  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-md w-full">
      <div className="bg-gray-100 p-4 flex items-center space-x-4">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="flex-1 bg-white rounded-full px-4 py-2 text-sm text-gray-500">
          idealista.com/inmueble/apartamento...
        </div>
      </div>

      <div className="p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
          <img
            src="https://github.com/ahuk15/propty/blob/main/Plain%20logo%20-%20500x500px%20(no%20background).png?raw=true"
            alt="Propty"
            className="w-16 h-16"
          />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-gray-900">Propty Extension Activated</h3>
          <p className="text-gray-600">
            Click the icon to analyze this listing instantly
          </p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-orange-700 font-semibold">
          Analysis in progress... 2 seconds remaining
        </div>
      </div>
    </div>
  );
};

// Contact Form Component
const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: '',
    newsletter: true
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await saveClubMemberToSupabase(formData);
      alert('🎉 Welcome to the Propty Club! You will receive a confirmation email soon.');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        role: '',
        newsletter: true
      });
    } catch (error) {
      console.error('Registration error:', error);
      if (error.message.includes('unique') || error.message.includes('duplicate') || error.message.includes('23505')) {
        alert('⚠️ This email address is already registered in the Propty Club!');
      } else {
        alert('❌ An error occurred during registration. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = () => {
    return formData.firstName && formData.lastName && formData.email && formData.role;
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">🚀 Join the Propty Club</h3>
        <p className="text-gray-300">Join the exclusive community of real estate investors</p>
      </div>

      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">First name *</label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:bg-gray-600 focus:border-blue-500 focus:outline-none transition-all"
              placeholder="John"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Last name *</label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:bg-gray-600 focus:border-blue-500 focus:outline-none transition-all"
              placeholder="Smith"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:bg-gray-600 focus:border-blue-500 focus:outline-none transition-all"
            placeholder="john.smith@email.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:bg-gray-600 focus:border-blue-500 focus:outline-none transition-all"
            placeholder="+34 600 123 456"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Who are you? *</label>
          <select
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white focus:bg-gray-600 focus:border-blue-500 focus:outline-none transition-all"
            required
          >
            <option value="">Select your profile</option>
            <option value="private-investor">Private investor</option>
            <option value="real-estate-agent">Real estate agent</option>
            <option value="wealth-advisor">Wealth advisor</option>
            <option value="real-estate-developer">Real estate developer</option>
            <option value="asset-manager">Asset manager</option>
            <option value="mortgage-broker">Mortgage broker</option>
            <option value="other">Other</option>
          </select>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!isFormValid() || isSubmitting}
          className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-orange-500 text-white rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Registration in progress...
            </div>
          ) : (
            'Join the Propty Club'
          )}
        </button>
      </div>
    </div>
  );
};

// Feature Card Component
const FeatureCard = ({ icon, title, description, color }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
      <div className={`w-16 h-16 bg-gradient-to-r ${color} rounded-2xl flex items-center justify-center text-white mb-6 text-3xl`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

// Pricing Card Component
const PricingCard = ({ name, price, period, features, cta, featured }) => {
  return (
    <div className={`relative bg-white rounded-2xl p-8 shadow-lg transition-all duration-300 hover:shadow-xl ${
      featured ? 'ring-2 ring-blue-500 scale-105' : 'hover:-translate-y-2'
    }`}>
      {featured && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-gradient-to-r from-blue-600 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-gray-900">{name}</h3>
          <div className="space-y-1">
            <span className="text-4xl font-bold text-blue-600">{price}</span>
            <p className="text-gray-600">{period}</p>
          </div>
        </div>

        <ul className="space-y-3 text-left">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Icons.Check />
              </div>
              <span className="text-gray-600">{feature}</span>
            </li>
          ))}
        </ul>

        <button className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${
          featured
            ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl hover:scale-105'
            : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
        }`}>
          {cta}
        </button>
      </div>
    </div>
  );
};

// Main App Component
const ProptyApp = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuIconOpen, setIsMobileMenuIconOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuIconOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <img
                src="https://github.com/ahuk15/propty/blob/main/(No%20background)%20Propty%20-%20Name%20+%20Logo%20(500x200px).png?raw=true"
                alt="Propty"
                className="h-16"
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {[
                { label: 'Features', id: 'features' },
                { label: 'Manual Entry', id: 'manual' },
                { label: 'Chrome Extension', id: 'extension' },
                { label: 'Pricing', id: 'pricing' },
                { label: 'Contact', id: 'contact' }
              ].map(({ label, id }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                >
                  {label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-blue-600 to-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-200 hover:scale-105"
              >
                Join Propty Club
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuIconOpen(!isMobileMenuIconOpen)}
            >
              {isMobileMenuIconOpen ? <Icons.X /> : <Icons.MenuIcon />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuIconOpen && (
            <div className="md:hidden border-t border-gray-200 py-3">
              <div className="flex flex-col space-y-2">
                {[
                  { label: 'Features', id: 'features' },
                  { label: 'Manual Entry', id: 'manual' },
                  { label: 'Chrome Extension', id: 'extension' },
                  { label: 'Pricing', id: 'pricing' },
                  { label: 'Contact', id: 'contact' }
                ].map(({ label, id }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="text-gray-700 hover:text-blue-600 font-medium text-left"
                  >
                    {label}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-gradient-to-r from-blue-600 to-orange-500 text-white px-6 py-2 rounded-full font-semibold text-center"
                >
                  Join Propty Club
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 via-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Your Intelligent
                  <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent"> Real Estate </span>
                  Co-Pilot
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Analyze the profitability of any real estate listing in seconds.
                  Fees, cash flow, returns: Propty calculates everything and reveals the property's potential.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 sm:flex-initial sm:min-w-[280px] inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105">
                    <Icons.FileText />
                    <span className="ml-2">Profitability Calculator</span>
                  </button>
                  <button className="flex-1 sm:flex-initial sm:min-w-[280px] inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105">
                    <Icons.Download />
                    <span className="ml-2">Download Extension</span>
                  </button>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => scrollToSection('features')}
                    className="min-w-[280px] inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-blue-300 transition-all duration-200"
                  >
                    <Icons.Play />
                    <span className="ml-2">See Features</span>
                  </button>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Icons.Star key={i} />
                    ))}
                  </div>
                  <span className="text-gray-600 font-medium">5.0 on Chrome Store</span>
                </div>
                <div className="text-gray-600">
                  <span className="font-bold text-blue-600">5k+</span> analyses performed
                </div>
              </div>
            </div>

            {/* Right Content - Dashboard Preview */}
            <div className="flex justify-center lg:justify-end">
              <DashboardPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Propty?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete tools specially designed for the Spanish real estate market
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Icons.Zap />,
                title: 'Instant Analysis',
                description: 'Propty extracts and analyzes listings from Idealista, Fotocasa and other platforms in seconds, with local market data.',
                color: 'from-yellow-400 to-orange-500'
              },
              {
                icon: <Icons.Calculator />,
                title: 'Spanish Tax Calculations',
                description: 'IBI property tax, Spanish notary fees, transfer tax (ITP), and all costs specific to the Spanish real estate market.',
                color: 'from-green-400 to-blue-500'
              },
              {
                icon: <Icons.TrendingUp />,
                title: 'Madrid District Data',
                description: 'Precise rental yields for all 21 Madrid districts, from Centro to Barajas, with real market prices per m².',
                color: 'from-purple-400 to-pink-500'
              },
              {
                icon: <Icons.Database />,
                title: 'Local Market Intelligence',
                description: 'Real-time data on Madrid property prices, rental rates, and market trends updated continuously.',
                color: 'from-blue-400 to-cyan-500'
              },
              {
                icon: <Icons.Shield />,
                title: 'Complete Privacy',
                description: 'All your analyses remain private. GDPR compliance guaranteed for Spanish users.',
                color: 'from-green-400 to-emerald-500'
              },
              {
                icon: <Icons.FileText />,
                title: 'PDF Reports',
                description: 'Export professional reports to help with Spanish bank loan negotiations and investment decisions.',
                color: 'from-red-400 to-orange-500'
              }
            ].map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Manual Analysis Section */}
      <section id="manual" className="py-20 bg-gradient-to-br from-blue-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Advanced Manual Entry
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Analyze any property by manually entering information.
              Perfect for off-market properties or new construction projects.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  Complete Market Analysis
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our manual entry form is specifically designed for the Madrid market,
                  with all 21 districts, Spanish tax calculations, and local rental data.
                  Perfect for new developments or properties sold privately.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    icon: <Icons.Home />,
                    title: 'All Madrid Districts',
                    description: 'Centro, Salamanca, Retiro, Chamartin and all 21 districts'
                  },
                  {
                    icon: <Icons.Calculator />,
                    title: 'Spanish Tax Calculations',
                    description: 'IBI property tax and work costs calculated automatically'
                  },
                  {
                    icon: <Icons.TrendingUp />,
                    title: 'Local Market Data',
                    description: 'Price per m² and rental rates for each Madrid district'
                  },
                  {
                    icon: <Icons.Database />,
                    title: 'Real-Time Data',
                    description: 'Updated Madrid real estate market data'
                  }
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white flex-shrink-0 text-xl">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                  <Icons.Zap />
                  <span className="ml-2">Madrid Specific Features</span>
                </h4>
                <ul className="space-y-2 text-blue-800">
                  <li className="flex items-center">
                    <Icons.Check />
                    <span className="ml-2">Spanish notary fees (2.5% vs 7.5% in France)</span>
                  </li>
                  <li className="flex items-center">
                    <Icons.Check />
                    <span className="ml-2">IBI property tax calculation by district</span>
                  </li>
                  <li className="flex items-center">
                    <Icons.Check />
                    <span className="ml-2">Madrid rental yield analysis</span>
                  </li>
                  <li className="flex items-center">
                    <Icons.Check />
                    <span className="ml-2">Spanish mortgage and insurance costs</span>
                  </li>
                </ul>
              </div>

              <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105">
                <Icons.FileText />
                <span className="ml-2">Access Form</span>
              </button>
            </div>

            <div className="flex justify-center">
              <ManualFormPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Extension Section */}
      <section id="extension" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-gray-900">
                  Propty Chrome Extension
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Transform your property browsing into a deal-finding machine.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  'Compatible with Idealista, Fotocasa for Madrid',
                  'Automatic data extraction from Madrid listings',
                  '1-click analysis with Madrid market data',
                  'Save your favorite Madrid analyses',
                  'Madrid good deal notifications',
                  'Works offline for saved analyses'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icons.Check />
                    </div>
                    <span className="text-lg text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105">
                <Icons.Chrome />
                <span className="ml-2">Add to Chrome</span>
              </button>
            </div>

            <div className="flex justify-center">
              <BrowserMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Investment Plans
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your investment strategy
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Free',
                price: '€0',
                period: 'Forever',
                features: [
                  '10 Madrid analyses per month',
                  'Basic automatic extraction',
                  'Essential profitability calculations',
                  'Community support'
                ],
                cta: 'Get Started Free',
                featured: false
              },
              {
                name: 'Pro',
                price: '€29',
                period: 'per month',
                features: [
                  'Unlimited analyses',
                  'Real-time market data',
                  'Personalized PDF reports',
                  'property comparison',
                  'Good deal alerts',
                  'Priority support'
                ],
                cta: 'Start Free Trial',
                featured: true
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: 'Contact us',
                features: [
                  'Everything in Pro',
                  'Dedicated API',
                  'Custom integration',
                  'Team training',
                  'Phone support',
                  'Guaranteed SLA'
                ],
                cta: 'Contact Us',
                featured: false
              }
            ].map((plan, index) => (
              <PricingCard key={index} {...plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold">
                  Join the Propty Club
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Join the exclusive community of real estate investors who use Propty
                  to find the best opportunities and maximize their profitability.
                </p>
              </div>
            </div>

            <div className="bg-gray-800 rounded-2xl p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <img
                  src="https://github.com/ahuk15/propty/blob/main/Plain%20logo%20-%20500x500px%20(no%20background).png?raw=true"
                  alt="Propty"
                  className="h-8 w-8"
                />
              </div>
              <p className="text-gray-400">
                The intelligent real estate co-pilot that transforms your investments.
              </p>
            </div>

            {[
              {
                title: 'Product',
                links: ['Chrome Extension', 'Web App', 'Privacy Policy', 'Features', 'Pricing']
              },
              {
                title: 'Resources',
                links: ['Madrid Investment Guide', 'Blog', 'Webinars', 'Help Center']
              },
              {
                title: 'Company',
                links: ['About', 'Careers', 'Press', 'Contact']
              }
            ].map((section, index) => (
              <div key={index} className="space-y-4">
                <h3 className="font-semibold text-orange-400">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <button className="text-gray-400 hover:text-white transition-colors text-left">
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Propty. All rights reserved. Made with ❤️ for real estate investors.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProptyApp;