import React, { useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  AdjustmentsHorizontalIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  ArrowsPointingOutIcon,
  ShoppingCartIcon,
  CheckIcon,
  SparklesIcon,
  RocketLaunchIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  CloudArrowUpIcon,
  ChevronDownIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import { StarIcon } from '@heroicons/react/24/solid';

// Sample product data
const PRODUCTS = [
  {
    id: 1,
    name: 'Employee Management System',
    slug: 'employee-management',
    category: 'HR',
    version: '3.2.1',
    rating: 4.8,
    reviews: 145,
    price: 0,
    description: 'Comprehensive solution for managing employee information, onboarding, performance tracking, and HR workflows.',
    features: [
      'Complete employee profiles and documentation',
      'Automated onboarding and offboarding processes',
      'Performance review system with customizable KPIs',
      'Leave management and approval workflows',
      'Employee self-service portal',
      'Reporting and analytics dashboard'
    ],
    tags: ['HR', 'Employee Data', 'Performance', 'Onboarding'],
     image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
     demoAvailable: true,
     badge: 'Most Popular',
    techSpecs: {
      deployment: 'On-premise or Cloud',
      resources: 'Minimum 4GB RAM, 2 CPU cores',
      database: 'MongoDB',
      os: 'Windows, macOS, Linux'
    }
  },
  {
    id: 2,
    name: 'Attendance Management System',
    slug: 'attendance-management',
    category: 'HR',
    version: '2.5.0',
    rating: 4.6,
    reviews: 98,
    price: 0,
    description: 'Track employee attendance, work hours, and time-off with advanced reporting and integration capabilities.',
    features: [
      'Multiple clock-in methods (biometric, QR code, geofencing)',
      'Real-time attendance tracking and notifications',
      'Shift scheduling and rotation management',
      'Overtime calculation and approval workflow'
    ],
    tags: ['HR', 'Attendance', 'Time Tracking', 'Scheduling'],
     image: 'https://images.unsplash.com/photo-1508780709619-79562169bc64?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
     demoAvailable: true,
     techSpecs: {
      deployment: 'On-premise or Cloud',
      resources: 'Minimum 2GB RAM, 1 CPU core',
      database: 'MongoDB'
    }
  },
  {
    id: 3,
    name: 'Payroll Management System',
    slug: 'payroll-management',
    category: 'Finance',
    version: '4.1.2',
    rating: 4.9,
    reviews: 210,
    price: 0,
    description: 'Automate salary calculations, tax deductions, and payslip generation with compliance for multiple tax jurisdictions.',
    features: [
      'Automated salary processing and calculations',
      'Tax management for multiple jurisdictions',
      'Direct deposit and payment processing',
      'Payslip generation and distribution'
    ],
    tags: ['Finance', 'Payroll', 'Accounting', 'Tax'],
     image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
     demoAvailable: true,
     badge: 'Top Rated',
    techSpecs: {
      deployment: 'On-premise or Cloud',
      resources: 'Minimum 4GB RAM, 2 CPU cores',
      database: 'MongoDB'
    }
  },
  {
    id: 4,
    name: 'Material Management System',
    slug: 'material-management',
    category: 'Inventory',
    version: '3.0.5',
    rating: 4.7,
    reviews: 175,
    price: 0,
    description: 'Efficiently track inventory, supplies, and assets with real-time updates and automated reordering.',
    features: [
      'Real-time inventory tracking and monitoring',
      'Barcode and QR code scanning capabilities',
      'Automated reordering and supplier management',
      'Asset tracking and maintenance scheduling'
    ],
    tags: ['Inventory', 'Asset Management', 'Supply Chain', 'Procurement'],
     image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
     demoAvailable: true,
     techSpecs: {
      deployment: 'On-premise or Cloud',
      resources: 'Minimum 4GB RAM, 2 CPU cores',
      database: 'MongoDB'
    }
  },
  {
    id: 5,
    name: 'Payment Gateway',
    slug: 'payment-gateway',
    category: 'Finance',
    version: '2.3.0',
    rating: 4.8,
    reviews: 156,
    price: 0,
    description: 'Secure and reliable payment processing solution for online transactions and invoicing.',
    features: [
      'Multiple payment method support',
      'Secure transaction processing',
      'Automated recurring billing',
      'Invoicing and payment tracking'
    ],
    tags: ['Finance', 'Payments', 'E-commerce', 'Security'],
     image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
     demoAvailable: true,
     techSpecs: {
      deployment: 'On-premise or Cloud',
      resources: 'Minimum 2GB RAM, 1 CPU core',
      database: 'MongoDB'
    }
  },
  {
    id: 6,
    name: 'Data/Code Bridge',
    slug: 'data-code-bridge',
    category: 'Development',
    version: '2.0.1',
    rating: 4.9,
    reviews: 128,
    price: 0,
    description: 'Advanced code conversion software for seamless integration between different programming languages and data formats.',
    features: [
      'Cross-language code conversion and translation',
      'Automated syntax and structure mapping',
      'Data format conversion between JSON, XML, CSV and more',
      'Integration with popular IDEs and development tools'
    ],
    tags: ['Development', 'Code Conversion', 'Integration', 'Programming'],
     image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
     demoAvailable: true,
     badge: 'New',
    techSpecs: {
      deployment: 'On-premise or Cloud',
      resources: 'Minimum 8GB RAM, 4 CPU cores',
      database: 'SQLite/PostgreSQL'
    }
  }
];

// Available categories for filtering
const CATEGORIES = [
  { name: 'All Categories', value: 'all', count: PRODUCTS.length },
  { name: 'HR', value: 'HR', count: PRODUCTS.filter(p => p.category === 'HR').length },
  { name: 'Finance', value: 'Finance', count: PRODUCTS.filter(p => p.category === 'Finance').length },
  { name: 'Inventory', value: 'Inventory', count: PRODUCTS.filter(p => p.category === 'Inventory').length },
  { name: 'Development', value: 'Development', count: PRODUCTS.filter(p => p.category === 'Development').length }
];

// Price ranges for filtering
const PRICE_RANGES = [
  { name: 'All Prices', value: 'all', min: 0, max: Infinity },
  { name: 'Under ₹1,000', value: 'under-1000', min: 0, max: 999 },
  { name: '₹1,000 - ₹1,500', value: '1000-1500', min: 1000, max: 1500 },
  { name: 'Over ₹1,500', value: 'over-1500', min: 1501, max: Infinity }
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12
    }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

// Product Card Component
function ProductCard({ product }) {

  const navigate = useNavigate();

  const handleBuy = () => {
  const notifications = JSON.parse(localStorage.getItem("notifications")) || [];

  notifications.unshift({
    id: Date.now(),
    message: `${product.name} added`,
    link: `/products/${product.slug}`
  });

  localStorage.setItem("notifications", JSON.stringify(notifications));

  navigate("/checkout", { state: product });
};
  return (
    <motion.div
      className="relative overflow-hidden transition-all duration-300 bg-white rounded-xl shadow-lg group hover:shadow-2xl border border-gray-100 flex flex-col h-full"
      variants={itemVariants}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-10">
          <span className={`px-3 py-1 text-xs font-bold rounded-full shadow-lg ${product.badge === 'Most Popular' ? 'bg-primary-600 text-white' :
              product.badge === 'Top Rated' ? 'bg-yellow-500 text-white' :
                'bg-secondary-600 text-white'
            }`}>
            {product.badge}
          </span>
        </div>
      )}

      {/* Image Section */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Category & Version */}
        <div className="flex items-center justify-between mb-3">
          <span className="px-2 py-1 text-xs font-semibold text-primary-700 bg-primary-50 rounded">
            {product.category}
          </span>
          <span className="text-xs text-gray-500">v{product.version}</span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                  }`}
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-gray-600">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>

        {/* Features List */}
        <div className="mb-4 space-y-2">
          {product.features.slice(0, 3).map((feature, index) => (
            <div key={index} className="flex items-start">
              <CheckIcon className="w-4 h-4 text-primary-600 mr-2 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-gray-600 line-clamp-1">{feature}</span>
            </div>
          ))}
        </div>

        {/* Price */}
        <div className="mb-4 pb-4 border-t border-gray-100 pt-4">
          <div className="flex items-baseline">
            <span className="text-3xl font-extrabold text-gray-900">{product.price === 0 ? "Free" : `₹${product.price.toLocaleString("en-IN")}`}</span>
            <span className="ml-2 text-sm text-gray-500">one-time</span>
          </div>
        </div>

         {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-3">
  {product.demoAvailable && (
    <button
      onClick={() => navigate('/demo', { state: { product } })}
      className="flex items-center justify-center px-4 py-2.5 text-sm font-medium text-primary-700 border-2 border-primary-600 rounded-lg hover:bg-primary-50 transition-all duration-300"
    >
      Try Live Demo
    </button>
  )}
  
    <button
      onClick={handleBuy}
      className="flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg hover:from-primary-700 hover:to-primary-800 shadow-md hover:shadow-lg transition-all duration-300"
    >
      <ShoppingCartIcon className="w-4 h-4 mr-1.5" />
      Buy Now
    </button>
  </div>

        {/* View Details Link */}
        <Link
          to={`/products/${product.slug}`}
          className="flex items-center justify-center w-full py-2.5 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 group/link"
        >
          <span>View Full Details</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-2 transition-transform duration-300 group-hover/link:translate-x-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </motion.div>
  );
}

// Filter Chip Component
function FilterChip({ label, onRemove }) {
  return (
    <motion.div
      className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
    >
      <span>{label}</span>
      <button
        onClick={onRemove}
        className="ml-2 hover:bg-primary-200 rounded-full p-0.5 transition-colors"
      >
        <XMarkIcon className="w-3 h-3" />
      </button>
    </motion.div>
  );
}

function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter products
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

    const priceRange = PRICE_RANGES.find(r => r.value === selectedPriceRange);
    const matchesPrice = !priceRange || (product.price >= priceRange.min && product.price <= priceRange.max);

    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'popular':
        return b.reviews - a.reviews;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedPriceRange('all');
    setSortBy('name');
  };

  const activeFiltersCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedPriceRange !== 'all' ? 1 : 0) +
    (searchQuery !== '' ? 1 : 0);

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
        <div className="absolute inset-0 z-0">
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="products-pattern" patternUnits="userSpaceOnUse" width="100" height="100">
                <circle cx="50" cy="50" r="2" fill="rgba(255, 255, 255, 0.2)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#products-pattern)" />
          </svg>
          <div className="absolute top-20 -left-24 w-96 h-96 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-gradient-to-br from-secondary-400 to-secondary-600 mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container relative z-10 px-4 mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-6 py-2 mb-8 text-sm font-semibold tracking-wider uppercase bg-white/10 rounded-full backdrop-blur-sm border border-white/20"
            >
              Our Products
            </motion.div>

            <motion.h1
              className="mb-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, type: "spring" }}
            >
              Enterprise-Grade
              <br />
              <span className="relative inline-block mt-2">
                <span className="relative z-10 text-secondary-300">Software Solutions</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-secondary-500/20 -z-10 skew-x-3"></span>
              </span>
            </motion.h1>

            <motion.p
              className="max-w-2xl mx-auto mb-10 text-xl text-primary-100/90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Browse through our premium collection of business applications designed to streamline
              operations and boost productivity across your organization.
            </motion.p>

            {/* Search Bar */}
            <motion.div
              className="max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <div className="relative">
                <MagnifyingGlassIcon className="absolute top-0 left-0 w-6 h-6 mt-4 ml-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products by name, category, or features..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-4 pl-12 pr-4 text-gray-900 bg-white rounded-xl shadow-xl focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent text-lg"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute top-0 right-0 mt-3 mr-3 p-1 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <XMarkIcon className="w-6 h-6 text-gray-400" />
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute -bottom-16 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-auto">
            <path fill="#f9fafb" fillOpacity="1" d="M0,192L40,197.3C80,203,160,213,240,197.3C320,181,400,139,480,149.3C560,160,640,224,720,218.7C800,213,880,139,960,122.7C1040,107,1120,149,1200,181.3C1280,213,1360,235,1400,245.3L1440,256L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16 bg-gray-50 -mt-8">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar - Desktop */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <motion.div
                className="sticky top-24 bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 flex items-center">
                    <FunnelIcon className="w-5 h-5 mr-2 text-primary-600" />
                    Filters
                  </h2>
                  {activeFiltersCount > 0 && (
                    <span className="px-2 py-1 text-xs font-bold text-white bg-primary-600 rounded-full">
                      {activeFiltersCount}
                    </span>
                  )}
                </div>

                {/* Categories */}
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <h3 className="mb-4 text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Categories
                  </h3>
                  <div className="space-y-3">
                    {CATEGORIES.map((category) => (
                      <label
                        key={category.value}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200 group"
                      >
                        <div className="flex items-center">
                          <input
                            type="radio"
                            name="category"
                            value={category.value}
                            checked={selectedCategory === category.value}
                            onChange={() => setSelectedCategory(category.value)}
                            className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                          />
                          <span className="ml-3 text-sm font-medium text-gray-700 group-hover:text-primary-600">
                            {category.name}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-1 rounded">
                          {category.count}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <h3 className="mb-4 text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Price Range
                  </h3>
                  <div className="space-y-3">
                    {PRICE_RANGES.map((range) => (
                      <label
                        key={range.value}
                        className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200 group"
                      >
                        <input
                          type="radio"
                          name="price"
                          value={range.value}
                          checked={selectedPriceRange === range.value}
                          onChange={() => setSelectedPriceRange(range.value)}
                          className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                        />
                        <span className="ml-3 text-sm font-medium text-gray-700 group-hover:text-primary-600">
                          {range.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Sort By */}
                <div className="mb-6">
                  <h3 className="mb-4 text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Sort By
                  </h3>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-sm font-medium text-gray-700"
                  >
                    <option value="name">Name (A-Z)</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="popular">Most Popular</option>
                  </select>
                </div>

                {/* Reset Button */}
                {activeFiltersCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="w-full px-4 py-3 text-sm font-semibold text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors duration-200 flex items-center justify-center"
                  >
                    <XMarkIcon className="w-4 h-4 mr-2" />
                    Reset All Filters
                  </button>
                )}
              </motion.div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Mobile Filter Button */}
              <div className="lg:hidden mb-6">
                <button
                  onClick={() => setShowMobileFilters(!showMobileFilters)}
                  className="w-full flex items-center justify-center px-4 py-3 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
                >
                  <AdjustmentsHorizontalIcon className="w-5 h-5 mr-2" />
                  <span className="font-medium">Filters & Sort</span>
                  {activeFiltersCount > 0 && (
                    <span className="ml-2 px-2 py-0.5 text-xs font-bold text-white bg-primary-600 rounded-full">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>
              </div>

              {/* Applied Filters */}
              {activeFiltersCount > 0 && (
                <motion.div
                  className="mb-6 p-4 bg-white rounded-lg shadow-sm border border-gray-100"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-gray-700">Active Filters:</h3>
                    <button
                      onClick={resetFilters}
                      className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <AnimatePresence>
                      {searchQuery && (
                        <FilterChip
                          label={`Search: "${searchQuery}"`}
                          onRemove={() => setSearchQuery('')}
                        />
                      )}
                      {selectedCategory !== 'all' && (
                        <FilterChip
                          label={`Category: ${selectedCategory}`}
                          onRemove={() => setSelectedCategory('all')}
                        />
                      )}
                      {selectedPriceRange !== 'all' && (
                        <FilterChip
                          label={`Price: ${PRICE_RANGES.find(r => r.value === selectedPriceRange)?.name}`}
                          onRemove={() => setSelectedPriceRange('all')}
                        />
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}

              {/* Results Header */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {sortedProducts.length} {sortedProducts.length === 1 ? 'Product' : 'Products'}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Showing {sortedProducts.length} of {PRODUCTS.length} total products
                  </p>
                </div>
              </div>

              {/* Products Grid */}
              {sortedProducts.length > 0 ? (
                <motion.div
                  className="grid gap-8 grid-cols-1 md:grid-cols-2 max-w-6xl"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {sortedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  className="p-12 text-center bg-white rounded-2xl shadow-lg"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <MagnifyingGlassIcon className="w-20 h-20 mx-auto mb-6 text-gray-300" />
                  <h3 className="mb-3 text-2xl font-bold text-gray-900">No Products Found</h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    We couldn't find any products matching your criteria. Try adjusting your filters or search term.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="px-6 py-3 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Clear All Filters
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlight Section */}
      <section className="py-20 bg-white">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <motion.span
              className="inline-block px-4 py-1.5 text-sm font-semibold tracking-wider text-primary-700 uppercase bg-primary-100 rounded-full mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Why Choose Us
            </motion.span>
            <motion.h2
              className="mb-5 text-3xl font-bold text-gray-900 md:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Why Choose Our Software
            </motion.h2>
            <motion.p
              className="max-w-2xl mx-auto text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our enterprise-grade solutions offer a seamless experience from purchase to implementation
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <RocketLaunchIcon className="w-7 h-7" />,
                title: "Easy Installation",
                description: "Download and set up with minimal technical knowledge using our streamlined wizards."
              },
              {
                icon: <ShieldCheckIcon className="w-7 h-7" />,
                title: "Secure Licensing",
                description: "Robust licensing system with flexible deployment options for your business."
              },
              {
                icon: <CloudArrowUpIcon className="w-7 h-7" />,
                title: "Flexible Deployment",
                description: "Choose between on-premise or cloud-based solutions based on your needs."
              },
              {
                icon: <CpuChipIcon className="w-7 h-7" />,
                title: "Regular Updates",
                description: "Continuous improvements and new features with automatic update system."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="relative p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center justify-center w-14 h-14 mb-5 text-white bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary-600 to-secondary-500 group-hover:w-full transition-all duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-r from-secondary-600 via-secondary-700 to-secondary-800">
        <div className="absolute inset-0 opacity-25 z-10">
          <svg className="absolute right-0 top-0 h-full opacity-20" width="400" viewBox="0 0 400 400">
            <g fill="none" stroke="white" strokeWidth="2">
              <circle cx="200" cy="200" r="50" />
              <circle cx="200" cy="200" r="100" />
              <circle cx="200" cy="200" r="150" />
            </g>
          </svg>
        </div>

        <div className="container px-4 mx-auto relative z-20">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              className="mb-6 text-3xl font-bold text-white sm:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Can't Find What You're Looking For?
            </motion.h2>
            <motion.p
              className="mb-10 text-xl text-white/80"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Contact our team for personalized consultation on finding the right software solution for your business.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-4 text-lg font-medium text-secondary-700 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-all duration-300 group"
              >
                <span>Contact Us</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductsPage;