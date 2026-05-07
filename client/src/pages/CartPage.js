import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  TrashIcon, 
  ShoppingCartIcon, 
  ShieldCheckIcon,
  LockClosedIcon,
  TagIcon,
  TruckIcon,
  CheckCircleIcon,
  XMarkIcon,
  GiftIcon,
  ArrowLeftIcon,
  SparklesIcon,
  HeartIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(price);
};

// Sample cart items
const INITIAL_CART_ITEMS = [
  {
    id: 1,
    name: 'Employee Management System',
    price: 0,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    license: 'Standard',
    category: 'HR',
    slug: 'employee-management'
  },
  {
    id: 3,
    name: 'Payroll Management System',
    price: 0,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    license: 'Professional',
    category: 'Finance',
    slug: 'payroll-management'
  }
];

// Suggested products
const SUGGESTED_PRODUCTS = [
  {
    id: 4,
    name: 'Material Management',
    price: 0,
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    description: 'Track inventory, supplies, and assets with real-time updates.',
    category: 'Inventory',
    slug: 'material-management',
    rating: 4.7
  },
  {
    id: 5,
    name: 'Payment Gateway',
    price: 0,
    image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    description: 'Secure payment processing for online transactions.',
    category: 'Finance',
    slug: 'payment-gateway',
    rating: 4.8
  },
  {
    id: 2,
    name: 'Attendance Management',
    price: 0,
    image: 'https://images.unsplash.com/photo-1508780709619-79562169bc64?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    description: 'Track employee attendance and work hours efficiently.',
    category: 'HR',
    slug: 'attendance-management',
    rating: 4.6
  },
  {
    id: 6,
    name: 'Data/Code Bridge',
    price: 0,
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    description: 'Advanced code conversion for seamless integration.',
    category: 'Development',
    slug: 'data-code-bridge',
    rating: 4.9
  }
];

// Animation variants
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

function CartPage() {
  const [cartItems, setCartItems] = useState(INITIAL_CART_ITEMS);
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [savedItems, setSavedItems] = useState([]);
  const [removedItem, setRemovedItem] = useState(null);

  // Calculate totals
  const subtotal = 0;
  const taxRate = 0.07;
  const tax = 0
  const discount = couponApplied ? couponDiscount : 0;
  const shipping = 0
  const total = 0
  const freeShippingThreshold = 2000;
  const progressToFreeShipping = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const handleRemoveItem = (id) => {
    const item = cartItems.find(i => i.id === id);
    setRemovedItem(item);
    setCartItems(cartItems.filter(item => item.id !== id));
    
    // Auto-clear undo notification after 5 seconds
    setTimeout(() => setRemovedItem(null), 5000);
  };

  const handleUndoRemove = () => {
    if (removedItem) {
      setCartItems([...cartItems, removedItem]);
      setRemovedItem(null);
    }
  };

  const handleSaveForLater = (id) => {
    const item = cartItems.find(i => i.id === id);
    if (item) {
      setSavedItems([...savedItems, item]);
      setCartItems(cartItems.filter(i => i.id !== id));
    }
  };

  const handleMoveToCart = (id) => {
    const item = savedItems.find(i => i.id === id);
    if (item) {
      setCartItems([...cartItems, item]);
      setSavedItems(savedItems.filter(i => i.id !== id));
    }
  };

  const handleApplyCoupon = () => {
    const validCoupons = {
      'WELCOME20': 0.2,
      'SAVE10': 0.1,
      'ENTERPRISE15': 0.15
    };
    
    const discountRate = validCoupons[couponCode.toUpperCase()];
    if (discountRate) {
      setCouponApplied(true);
      setCouponDiscount(subtotal * discountRate);
    } else {
      alert('Invalid coupon code. Try: WELCOME20, SAVE10, or ENTERPRISE15');
    }
  };

  const handleClearCoupon = () => {
    setCouponApplied(false);
    setCouponDiscount(0);
    setCouponCode('');
  };

  return (
    <div className="relative overflow-hidden bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
        <div className="absolute inset-0 z-0">
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="cart-pattern" patternUnits="userSpaceOnUse" width="100" height="100">
                <circle cx="50" cy="50" r="2" fill="rgba(255, 255, 255, 0.2)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cart-pattern)" />
          </svg>
        </div>

        <div className="container relative z-10 px-4 mx-auto">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-white/10 backdrop-blur-sm">
              <ShoppingCartIcon className="w-8 h-8" />
            </div>
            <h1 className="mb-4 text-4xl font-extrabold md:text-5xl">Your Shopping Cart</h1>
            <p className="text-xl text-primary-100/90">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </motion.div>
        </div>

        <div className="absolute -bottom-16 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-auto">
            <path fill="#f9fafb" fillOpacity="1" d="M0,192L40,197.3C80,203,160,213,240,197.3C320,181,400,139,480,149.3C560,160,640,224,720,218.7C800,213,880,139,960,122.7C1040,107,1120,149,1200,181.3C1280,213,1360,235,1400,245.3L1440,256L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 -mt-8">
        <div className="container px-4 mx-auto max-w-7xl">
          {/* Undo Notification */}
          <AnimatePresence>
            {removedItem && (
              <motion.div
                className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl flex items-center justify-between shadow-md"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-yellow-600 mr-3" />
                  <span className="text-yellow-800 font-medium">
                    "{removedItem.name}" removed from cart
                  </span>
                </div>
                <button
                  onClick={handleUndoRemove}
                  className="px-4 py-2 text-sm font-semibold text-yellow-700 hover:text-yellow-900 hover:bg-yellow-100 rounded-lg transition-colors"
                >
                  Undo
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {cartItems.length > 0 ? (
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Cart Items */}
              <div className="w-full lg:w-2/3">
                {/* Free Shipping Progress */}
                {subtotal < freeShippingThreshold && (
                  <motion.div
                    className="mb-6 p-6 bg-white rounded-xl shadow-lg border border-gray-100"
                    variants={fadeInUp}
                    initial="hidden"
                    animate="visible"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <TruckIcon className="w-6 h-6 text-primary-600 mr-3" />
                        <span className="font-semibold text-gray-900">
                          {formatPrice(freeShippingThreshold - subtotal)} away from FREE shipping!
                        </span>
                      </div>
                      <GiftIcon className="w-6 h-6 text-secondary-500" />
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressToFreeShipping}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                )}

                {/* Cart Items List */}
                <motion.div 
                  className="p-6 bg-white rounded-xl shadow-lg border border-gray-100"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Cart Items</h2>
                    {cartItems.length > 0 && (
                      <button 
                        className="text-sm text-red-600 hover:text-red-800 font-medium"
                        onClick={() => setCartItems([])}
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  
                  <div className="space-y-6">
                    <AnimatePresence>
                      {cartItems.map((item) => (
                        <motion.div 
                          key={item.id}
                          className="relative pb-6 border-b border-gray-200 last:border-b-0 last:pb-0"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="flex flex-col sm:flex-row gap-4">
                            {/* Product Image */}
                            <Link to={`/products/${item.slug}`} className="flex-shrink-0">
                              <div className="w-full sm:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden group">
                                <img 
                                  src={item.image} 
                                  alt={item.name} 
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                              </div>
                            </Link>
                            
                            {/* Product Details */}
                            <div className="flex-1">
                              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                                <div className="flex-1">
                                  <Link 
                                    to={`/products/${item.slug}`}
                                    className="text-lg font-bold text-gray-900 hover:text-primary-600 transition-colors block mb-1"
                                  >
                                    {item.name}
                                  </Link>
                                  <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-3">
                                    <span className="px-2 py-1 bg-primary-50 text-primary-700 rounded font-medium">
                                      {item.category}
                                    </span>
                                    <span>•</span>
                                    <span>License: {item.license}</span>
                                  </div>
                                  
                                  {/* Quantity Controls */}
                                  <div className="flex items-center gap-4">
                                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                      <button 
                                        className="w-10 h-10 text-gray-600 hover:bg-gray-100 transition-colors flex items-center justify-center"
                                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                      >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                        </svg>
                                      </button>
                                      <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                                        min="1"
                                        className="w-14 h-10 text-center border-x border-gray-300 focus:outline-none font-semibold"
                                      />
                                      <button 
                                        className="w-10 h-10 text-gray-600 hover:bg-gray-100 transition-colors flex items-center justify-center"
                                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                      >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                        </svg>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                                
                                {/* Price */}
                                <div className="text-right">
                                  <div className="text-2xl font-extrabold text-gray-900 mb-2">
                                    {formatPrice(item.price * item.quantity)}
                                  </div>
                                  {item.quantity > 1 && (
                                    <div className="text-sm text-gray-500">
                                      {formatPrice(item.price)} each
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              {/* Actions */}
                              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100">
                                <button 
                                  className="flex items-center text-sm text-primary-600 hover:text-primary-800 font-medium transition-colors"
                                  onClick={() => handleSaveForLater(item.id)}
                                >
                                  <HeartIcon className="w-4 h-4 mr-1.5" />
                                  Save for Later
                                </button>
                                <button 
                                  className="flex items-center text-sm text-red-600 hover:text-red-800 font-medium transition-colors"
                                  onClick={() => handleRemoveItem(item.id)}
                                >
                                  <TrashIcon className="w-4 h-4 mr-1.5" />
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                  
                  {/* Continue Shopping */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <Link 
                      to="/products" 
                      className="inline-flex items-center text-primary-600 hover:text-primary-800 font-medium transition-colors group"
                    >
                      <ArrowLeftIcon className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
                      Continue Shopping
                    </Link>
                  </div>
                </motion.div>

                {/* Saved for Later */}
                {savedItems.length > 0 && (
                  <motion.div
                    className="mt-8 p-6 bg-white rounded-xl shadow-lg border border-gray-100"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                      <HeartSolidIcon className="w-6 h-6 text-red-500 mr-2" />
                      Saved for Later ({savedItems.length})
                    </h3>
                    <div className="space-y-4">
                      {savedItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 pb-4 border-b border-gray-200 last:border-b-0">
                          <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{item.name}</h4>
                            <p className="text-sm text-gray-600">{formatPrice(item.price)}</p>
                          </div>
                          <button
                            onClick={() => handleMoveToCart(item.id)}
                            className="px-4 py-2 text-sm font-medium text-primary-600 border border-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
                          >
                            Move to Cart
                          </button>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
              
              {/* Order Summary Sidebar */}
              <div className="w-full lg:w-1/3">
                <motion.div 
                  className="sticky top-24 p-6 bg-white rounded-xl shadow-xl border border-gray-100"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
                  
                  {/* Price Breakdown */}
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal ({cartItems.length} items)</span>
                      <span className="font-semibold text-gray-900">{formatPrice(subtotal)}</span>
                    </div>
                    
                    <div className="flex justify-between text-gray-600">
                      <span>Tax (7%)</span>
                      <span className="font-semibold text-gray-900">{formatPrice(tax)}</span>
                    </div>
                    
                    <div className="flex justify-between text-gray-600">
                      <div className="flex items-center">
                        <TruckIcon className="w-4 h-4 mr-1" />
                        <span>Shipping</span>
                      </div>
                      <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                        {shipping === 0 ? 'FREE' : `$formatPrice(shipping)`}
                      </span>
                    </div>
                    
                    {couponApplied && (
                      <div className="flex justify-between text-green-600">
                        <div className="flex items-center">
                          <TagIcon className="w-4 h-4 mr-1" />
                          <span>Discount</span>
                        </div>
                        <span className="font-semibold">-{formatPrice(discount)}</span>
                      </div>
                    )}
                    
                    <div className="pt-4 mt-4 border-t border-gray-200">
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-gray-900">Total</span>
                        <div className="text-right">
                          <div className="text-3xl font-extrabold text-gray-900">{formatPrice(total)}</div>
                          <div className="text-sm text-gray-500">INR</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Coupon Code */}
                  <div className="mb-6">
                    <label className="block mb-3 text-sm font-bold text-gray-900 flex items-center">
                      <TagIcon className="w-4 h-4 mr-2" />
                      Have a Coupon Code?
                    </label>
                    {!couponApplied ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Enter code"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                        <button
                          onClick={handleApplyCoupon}
                          className="px-6 py-3 text-white font-medium bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors whitespace-nowrap"
                        >
                          Apply
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center text-green-800">
                          <CheckCircleIcon className="w-5 h-5 mr-2" />
                          <span className="font-semibold">{couponCode.toUpperCase()} applied!</span>
                        </div>
                        <button
                          onClick={handleClearCoupon}
                          className="text-red-600 hover:text-red-800 transition-colors"
                        >
                          <XMarkIcon className="w-5 h-5" />
                        </button>
                      </div>
                    )}
                    <p className="mt-2 text-xs text-gray-500">
                      Try: WELCOME20, SAVE10, or ENTERPRISE15
                    </p>
                  </div>
                  
                  {/* Checkout Button */}
                  <Link
                    to="/checkout"
                    className="flex items-center justify-center w-full px-6 py-4 mb-4 text-lg font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl shadow-lg hover:from-primary-700 hover:to-primary-800 hover:shadow-xl transition-all duration-300"
                  >
                    <LockClosedIcon className="w-5 h-5 mr-2" />
                    Proceed to Checkout
                  </Link>
                  
                  {/* Trust Badges */}
                  <div className="space-y-4">
                    <div className="flex items-center text-sm text-gray-600 p-3 bg-gray-50 rounded-lg">
                      <ShieldCheckIcon className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                      <span>Secure checkout with SSL encryption</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600 p-3 bg-gray-50 rounded-lg">
                      <CheckCircleIcon className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" />
                      <span>30-day money-back guarantee</span>
                    </div>
                  </div>
                  
                  {/* Payment Methods */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="mb-4 text-sm font-bold text-gray-900">We Accept</h3>
                    <div className="grid grid-cols-4 gap-3">
                      {[
                        'https://cdn-icons-png.flaticon.com/128/196/196578.png',
                        'https://cdn-icons-png.flaticon.com/128/196/196561.png',
                        'https://cdn-icons-png.flaticon.com/128/196/196565.png',
                        'https://cdn-icons-png.flaticon.com/128/196/196539.png'
                      ].map((src, index) => (
                        <div key={index} className="p-2 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors bg-white">
                          <img src={src} alt="Payment method" className="h-6 w-full object-contain" />
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          ) : (
            <motion.div 
              className="p-16 text-center bg-white rounded-2xl shadow-xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center justify-center w-24 h-24 mb-6 rounded-full bg-gray-100">
                <ShoppingCartIcon className="w-12 h-12 text-gray-400" />
              </div>
              <h2 className="mb-3 text-3xl font-bold text-gray-900">Your Cart is Empty</h2>
              <p className="mb-8 text-lg text-gray-600 max-w-md mx-auto">
                Looks like you haven't added any products to your cart yet. Start shopping to find great deals!
              </p>
              <Link 
                to="/products" 
                className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl shadow-lg hover:from-primary-700 hover:to-primary-800 hover:shadow-xl transition-all duration-300"
              >
                <SparklesIcon className="w-5 h-5 mr-2" />
                Browse Products
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* Suggested Products */}
      {cartItems.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container px-4 mx-auto max-w-7xl">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Complete Your Purchase</h2>
              <p className="text-lg text-gray-600">Customers who bought these items also purchased</p>
            </motion.div>
            
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {SUGGESTED_PRODUCTS.map((product, index) => (
                <motion.div 
                  key={product.id}
                  className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
                  variants={fadeInUp}
                  whileHover={{ y: -8 }}
                >
                  <Link to={`/products/${product.slug}`}>
                    <div className="h-48 overflow-hidden bg-gray-100">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                  </Link>
                  <div className="p-5">
                    <span className="inline-block px-2 py-1 text-xs font-semibold text-primary-700 bg-primary-50 rounded mb-2">
                      {product.category}
                    </span>
                    <Link to={`/products/${product.slug}`}>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-extrabold text-gray-900">{formatPrice(product.price)}</span>
                      <button className="px-4 py-2 text-sm font-medium text-primary-600 border border-primary-600 rounded-lg hover:bg-primary-50 transition-colors">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}

export default CartPage;
