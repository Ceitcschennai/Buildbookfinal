import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ChevronRightIcon,
  ArrowLongRightIcon,
  CheckCircleIcon,
  SparklesIcon,
  ShieldCheckIcon,
  CubeTransparentIcon,
  ClockIcon,
  UserGroupIcon,
  ChartBarIcon,
  CogIcon,
  CloudArrowUpIcon,
  DocumentChartBarIcon
} from '@heroicons/react/24/outline';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
      duration: 0.5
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

const SolutionCard = ({ icon, title, description, features, category, to }) => (
  <motion.div
    className="relative overflow-hidden transition-all duration-300 bg-white rounded-xl shadow-lg group hover:shadow-2xl border border-gray-100"
    variants={itemVariants}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
  >
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-600 to-secondary-500"></div>
    
    <div className="p-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center justify-center w-14 h-14 text-white bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl shadow-lg transform group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <span className="px-3 py-1 text-xs font-semibold text-primary-700 bg-primary-100 rounded-full">{category}</span>
      </div>
      
      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
        {title}
      </h3>
      
      <p className="text-gray-600 mb-6">{description}</p>
      
      <div className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start">
            <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-2 flex-shrink-0 mt-0.5" />
            <span className="text-gray-700 text-sm">{feature}</span>
          </div>
        ))}
      </div>
      
      <Link
        to={to}
        className="inline-flex items-center text-primary-600 hover:text-primary-800 font-medium transition-all duration-300 group"
      >
        <span>Learn More</span>
        <ArrowLongRightIcon className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </div>
  </motion.div>
);

const IndustryCard = ({ icon, title, description }) => (
  <motion.div
    className="relative p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 group"
    variants={fadeInUp}
    whileHover={{ y: -3 }}
  >
    <div className="flex items-center justify-center w-12 h-12 mb-4 text-white bg-gradient-to-br from-secondary-600 to-secondary-700 rounded-lg transform group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h4 className="text-lg font-bold text-gray-900 mb-2">{title}</h4>
    <p className="text-gray-600 text-sm">{description}</p>
  </motion.div>
);

function SolutionsPage() {
  const solutions = [
    {
      icon: <UserGroupIcon className="w-7 h-7" />,
      title: "Employee Management",
      description: "Comprehensive HR solution for managing your entire workforce lifecycle from onboarding to offboarding.",
      category: "HR",
      features: [
        "Complete employee profiles and records",
        "Performance tracking and reviews",
        "Leave and absence management",
        "Document management system"
      ],
      to: "/products/employee-management"
    },
    {
      icon: <ClockIcon className="w-7 h-7" />,
      title: "Attendance Tracking",
      description: "Real-time attendance monitoring with biometric integration and automated reporting capabilities.",
      category: "HR",
      features: [
        "Biometric and mobile clock-in/out",
        "Shift scheduling and management",
        "Overtime calculation automation",
        "Real-time attendance dashboards"
      ],
      to: "/products/attendance-management"
    },
    {
      icon: <DocumentChartBarIcon className="w-7 h-7" />,
      title: "Payroll Processing",
      description: "Automated payroll system with tax calculations, statutory compliance, and seamless bank integration.",
      category: "Finance",
      features: [
        "Automated salary calculations",
        "Tax and statutory compliance",
        "Direct bank transfer integration",
        "Payslip generation and distribution"
      ],
      to: "/products/payroll-management"
    },
    {
      icon: <CubeTransparentIcon className="w-7 h-7" />,
      title: "Material Management",
      description: "Complete inventory and asset tracking solution with real-time stock updates and vendor management.",
      category: "Inventory",
      features: [
        "Real-time inventory tracking",
        "Purchase order management",
        "Vendor and supplier management",
        "Automated reorder alerts"
      ],
      to: "/products/material-management"
    },
    {
      icon: <ChartBarIcon className="w-7 h-7" />,
      title: "Payment Gateway",
      description: "Secure payment processing with multi-currency support and comprehensive fraud protection.",
      category: "Finance",
      features: [
        "Multi-currency transactions",
        "PCI DSS compliant security",
        "Real-time payment tracking",
        "Automated reconciliation"
      ],
      to: "/products/payment-gateway"
    },
    {
      icon: <CogIcon className="w-7 h-7" />,
      title: "Data/Code Bridge",
      description: "Advanced integration platform for seamless data transformation and code conversion across systems.",
      category: "Development",
      features: [
        "Multi-language code conversion",
        "Data format transformation",
        "API integration management",
        "Real-time synchronization"
      ],
      to: "/products/data-code-bridge"
    }
  ];

  const industries = [
    {
      icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/></svg>,
      title: "Education",
      description: "Streamline student management, attendance, and administrative processes."
    },
    {
      icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/></svg>,
      title: "Healthcare",
      description: "Manage patient records, staff scheduling, and medical inventory efficiently."
    },
    {
      icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd"/></svg>,
      title: "Manufacturing",
      description: "Optimize production workflows, inventory, and workforce management."
    },
    {
      icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/></svg>,
      title: "Retail",
      description: "Manage sales, inventory, customer relationships, and point-of-sale systems."
    },
    {
      icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd"/><path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z"/></svg>,
      title: "IT Services",
      description: "Project management, resource allocation, and client billing solutions."
    },
    {
      icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/></svg>,
      title: "Hospitality",
      description: "Staff scheduling, guest management, and operational efficiency tools."
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
        <div className="absolute inset-0 z-0">
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="solutions-pattern" patternUnits="userSpaceOnUse" width="100" height="100">
                <circle cx="50" cy="50" r="2" fill="rgba(255, 255, 255, 0.2)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#solutions-pattern)" />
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
              Complete Solutions
            </motion.div>

            <motion.h1
              className="mb-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, type: "spring" }}
            >
              Transforming Businesses with
              <br />
              <span className="relative inline-block mt-2">
                <span className="relative z-10 text-secondary-300">Integrated Solutions</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-secondary-500/20 -z-10 skew-x-3"></span>
              </span>
            </motion.h1>

            <motion.p
              className="max-w-2xl mx-auto mb-10 text-xl text-primary-100/90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Discover our comprehensive suite of software solutions designed to streamline
              operations, boost productivity, and drive growth across your organization.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-4 text-lg font-medium text-primary-700 transition-all duration-300 bg-white rounded-lg shadow-lg hover:bg-gray-50 hover:transform hover:translateY(-2px) group"
              >
                <span>Schedule a Demo</span>
                <ChevronRightIcon className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="absolute -bottom-16 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-auto">
            <path fill="#f9fafb" fillOpacity="1" d="M0,192L40,197.3C80,203,160,213,240,197.3C320,181,400,139,480,149.3C560,160,640,224,720,218.7C800,213,880,139,960,122.7C1040,107,1120,149,1200,181.3C1280,213,1360,235,1400,245.3L1440,256L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      {/* Solutions Grid Section */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <motion.span
              className="inline-block px-4 py-1.5 text-sm font-semibold tracking-wider text-primary-700 uppercase bg-primary-100 rounded-full mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Products
            </motion.span>
            <motion.h2
              className="mb-5 text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-600 md:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Comprehensive Business Solutions
            </motion.h2>
            <motion.p
              className="max-w-2xl mx-auto text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Each solution is designed to integrate seamlessly with your existing systems
              while providing powerful standalone functionality.
            </motion.p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {solutions.map((solution, index) => (
              <SolutionCard key={index} {...solution} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-50/30 to-white opacity-50"></div>
        <div className="absolute right-0 top-0 w-96 h-96 bg-gradient-to-br from-primary-100 to-primary-50 rounded-full filter blur-3xl opacity-30 transform translate-x-1/2 -translate-y-1/2"></div>

        <div className="container px-4 mx-auto max-w-7xl relative z-10">
          <div className="text-center mb-16">
            <motion.span
              className="inline-block px-4 py-1.5 text-sm font-semibold tracking-wider text-secondary-700 uppercase bg-secondary-100 rounded-full mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Industries We Serve
            </motion.span>
            <motion.h2
              className="mb-5 text-3xl font-bold text-gray-900 md:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Tailored Solutions for Every Industry
            </motion.h2>
            <motion.p
              className="max-w-2xl mx-auto text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our flexible platform adapts to the unique needs of various industries,
              delivering specialized solutions that drive results.
            </motion.p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {industries.map((industry, index) => (
              <IndustryCard key={index} {...industry} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <motion.h2
              className="mb-5 text-3xl font-bold text-gray-900 md:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Why Choose Our Solutions
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: <CloudArrowUpIcon className="w-6 h-6" />,
                title: "Cloud-Based Infrastructure",
                description: "Access your data securely from anywhere with our robust cloud platform, ensuring 99.9% uptime and automatic backups."
              },
              {
                icon: <ShieldCheckIcon className="w-6 h-6" />,
                title: "Enterprise Security",
                description: "Bank-level encryption, multi-factor authentication, and compliance with international security standards."
              },
              {
                icon: <CogIcon className="w-6 h-6" />,
                title: "Easy Integration",
                description: "Seamlessly connect with your existing tools and workflows through our comprehensive API and pre-built integrations."
              },
              {
                icon: <SparklesIcon className="w-6 h-6" />,
                title: "Continuous Innovation",
                description: "Regular updates with new features and improvements based on customer feedback and industry trends."
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                className="flex bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex-shrink-0 mr-5">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 text-white">
                    {benefit.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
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
              Ready to Transform Your Operations?
            </motion.h2>
            <motion.p
              className="mb-10 text-xl text-white/80"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Let's discuss how our solutions can address your specific business challenges.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-secondary-700 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-all duration-300 group"
              >
                <span>Contact Sales</span>
                <ArrowLongRightIcon className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white border border-white/50 rounded-lg backdrop-blur-sm bg-white/10 hover:bg-white/20 transition-all duration-300"
              >
                View Pricing
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SolutionsPage;
