
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CheckIcon,
  XMarkIcon,
  SparklesIcon,
  ArrowLongRightIcon,
  QuestionMarkCircleIcon
} from '@heroicons/react/24/outline';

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

const formatPrice = (amount) => {
  return amount === 0 ? "Free" : `₹${amount.toLocaleString("en-IN")}`;
};

const PricingCard = ({ plan, isPopular, billingCycle }) => {
  const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
  const savings = billingCycle === 'annual' ? plan.savings : null;

  return (
    <motion.div
      className={`relative overflow-hidden transition-all duration-300 bg-white rounded-2xl shadow-lg hover:shadow-2xl border-2 ${
        isPopular ? 'border-primary-600 transform scale-105' : 'border-gray-200'
      }`}
      variants={fadeInUp}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      {isPopular && (
        <div className="absolute top-0 left-0 right-0">
          <div className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white text-center py-2 text-sm font-semibold">
            <SparklesIcon className="w-4 h-4 inline mr-1" />
            MOST POPULAR
          </div>
        </div>
      )}khh

      <div className={`p-8 ${isPopular ? 'pt-16' : ''}`}>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
        <p className="text-gray-600 mb-6">{plan.description}</p>

        <div className="mb-6">
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold text-gray-900">{formatPrice(price)}</span>
            <span className="text-gray-600 ml-2">/{billingCycle === 'monthly' ? 'mo' : 'year'}</span>
          </div>
          {savings && (
            <p className="text-sm text-primary-600 font-medium mt-2">
              Save {formatPrice(savings)} per year
            </p>
          )}
        </div>

        <Link
          to="/register"
          className={`block w-full text-center px-6 py-3 rounded-lg font-medium transition-all duration-300 mb-6 ${
            isPopular
              ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800 shadow-lg hover:shadow-xl'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          {plan.cta}
        </Link>

        <div className="space-y-4">
          <p className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
            {plan.featuresTitle}
          </p>
          <ul className="space-y-3">
            {plan.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <CheckIcon className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>

          {plan.notIncluded && plan.notIncluded.length > 0 && (
            <ul className="space-y-3 pt-4 border-t border-gray-200">
              {plan.notIncluded.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <XMarkIcon className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      className="border border-gray-200 rounded-lg overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <button
        className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold text-gray-900">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-5 text-gray-600">
          {answer}
        </div>
      </motion.div>
    </motion.div>
  );
};

function PricingPage() {
  const [billingCycle, setBillingCycle] = useState('annual');

  const pricingPlans = [
    {
      name: "Starter",
      description: "Perfect for small businesses getting started",
      monthlyPrice: 0,
      annualPrice: 0,
      savings: 0,
      cta: "Start Free Trial",
      featuresTitle: "Everything you need:",
      features: [
        "Up to 50 employees",
        "Basic reporting and analytics",
        "Email support",
        "Mobile app access",
        "Core HR features",
        "Document storage (5GB)"
      ],
      notIncluded: [
        "Advanced analytics",
        "Priority support",
        "Custom integrations",
        "Dedicated account manager"
      ]
    },
    {
      name: "Professional",
      description: "Advanced features for growing companies",
      monthlyPrice: 0,
      annualPrice: 0,
      savings: 0,
      cta: "Start Free Trial",
      featuresTitle: "Everything in Starter, plus:",
      features: [
        "Up to 200 employees",
        "Advanced reporting and analytics",
        "Priority email & chat support",
        "Custom workflows",
        "API access",
        "Document storage (50GB)",
        "Attendance management",
        "Payroll integration",
        "Performance reviews"
      ],
      notIncluded: [
        "Dedicated account manager",
        "Custom integrations",
        "SLA guarantee"
      ]
    },
    {
      name: "Enterprise",
      description: "Comprehensive solution for large organizations",
      monthlyPrice: 0,
      annualPrice: 0,
      savings: 0,
      cta: "Contact Sales",
      featuresTitle: "Everything in Professional, plus:",
      features: [
        "Unlimited employees",
        "Custom analytics dashboards",
        "24/7 phone & email support",
        "Dedicated account manager",
        "Custom integrations",
        "Unlimited document storage",
        "Advanced security features",
        "SLA guarantee (99.9% uptime)",
        "On-premise deployment option",
        "Custom training sessions",
        "White-label options"
      ],
      notIncluded: []
    }
  ];

  const faqs = [
    {
      question: "Can I switch plans at any time?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle, and we'll prorate any differences."
    },
    {
      question: "Is there a free trial available?",
      answer: "Yes! We offer a 14-day free trial for all our plans (except Enterprise). No credit card required to start your trial."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. Enterprise customers can also arrange custom payment terms."
    },
    {
      question: "Do you offer discounts for nonprofits or educational institutions?",
      answer: "Yes, we offer special pricing for registered nonprofits and educational institutions. Please contact our sales team to discuss eligibility and pricing."
    },
    {
      question: "What happens if I exceed my employee limit?",
      answer: "You'll receive a notification when you approach your limit. You can either upgrade to a higher plan or purchase additional employee slots at a prorated rate."
    },
    {
      question: "Can I cancel my subscription?",
      answer: "Yes, you can cancel your subscription at any time. Your access will continue until the end of your current billing period, and you won't be charged again."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use bank-level 256-bit SSL encryption, conduct regular security audits, and are compliant with GDPR, HIPAA, and SOC 2 standards."
    },
    {
      question: "Do you provide training and onboarding?",
      answer: "Yes! All plans include access to our comprehensive knowledge base and video tutorials. Professional plans include email onboarding support, and Enterprise plans include dedicated training sessions."
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
        <div className="absolute inset-0 z-0">
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="pricing-pattern" patternUnits="userSpaceOnUse" width="100" height="100">
                <circle cx="50" cy="50" r="2" fill="rgba(255, 255, 255, 0.2)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pricing-pattern)" />
          </svg>
          <div className="absolute top-20 -left-24 w-96 h-96 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        </div>

        <div className="container relative z-10 px-4 mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-6 py-2 mb-8 text-sm font-semibold tracking-wider uppercase bg-white/10 rounded-full backdrop-blur-sm border border-white/20"
            >
              Simple, Transparent Pricing
            </motion.div>

            <motion.h1
              className="mb-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, type: "spring" }}
            >
              Plans That Grow
              <br />
              <span className="relative inline-block mt-2">
                <span className="relative z-10 text-secondary-300">With Your Business</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-secondary-500/20 -z-10 skew-x-3"></span>
              </span>
            </motion.h1>

            <motion.p
              className="max-w-2xl mx-auto mb-10 text-xl text-primary-100/90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Choose the perfect plan for your organization. No hidden fees, no surprises.
              Start with a 14-day free trial.
            </motion.p>

            {/* Billing Toggle */}
            <motion.div
              className="flex items-center justify-center space-x-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <span className={`text-lg ${billingCycle === 'monthly' ? 'text-white font-semibold' : 'text-primary-200'}`}>
                Monthly
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
                className="relative inline-flex items-center h-8 w-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 transition-colors duration-300"
              >
                <motion.span
                  className="inline-block w-6 h-6 transform bg-white rounded-full shadow-lg"
                  animate={{
                    x: billingCycle === 'annual' ? 28 : 4
                  }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
              <span className={`text-lg ${billingCycle === 'annual' ? 'text-white font-semibold' : 'text-primary-200'}`}>
                Annual
                <span className="ml-2 px-2 py-0.5 text-xs bg-secondary-500 rounded-full">Save 20%</span>
              </span>
            </motion.div>
          </div>
        </div>

        <div className="absolute -bottom-16 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-auto">
            <path fill="#ffffff" fillOpacity="1" d="M0,192L40,197.3C80,203,160,213,240,197.3C320,181,400,139,480,149.3C560,160,640,224,720,218.7C800,213,880,139,960,122.7C1040,107,1120,149,1200,181.3C1280,213,1360,235,1400,245.3L1440,256L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      {/* Pricing Cards Section */}
      <section className="py-20 bg-white">
        <div className="container px-4 mx-auto max-w-7xl">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
          >
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={index}
                plan={plan}
                isPopular={index === 1}
                billingCycle={billingCycle}
              />
            ))}
          </motion.div>

          {/* Enterprise Contact */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-600 mb-4">
              Need a custom solution for your organization?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 text-base font-medium text-primary-600 border-2 border-primary-600 rounded-lg hover:bg-primary-50 transition-all duration-300 group"
            >
              <span>Contact our sales team</span>
              <ArrowLongRightIcon className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <motion.h2
              className="text-3xl font-bold text-gray-900 md:text-4xl mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Compare All Features
            </motion.h2>
            <motion.p
              className="text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              See what's included in each plan
            </motion.p>
          </div>

          <motion.div
            className="overflow-x-auto bg-white rounded-xl shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Features</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Starter</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900 bg-primary-50">Professional</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { feature: "Employee Limit", starter: "50", professional: "200", enterprise: "Unlimited" },
                  { feature: "Document Storage", starter: "5GB", professional: "50GB", enterprise: "Unlimited" },
                  { feature: "Mobile App", starter: true, professional: true, enterprise: true },
                  { feature: "Basic Reporting", starter: true, professional: true, enterprise: true },
                  { feature: "Advanced Analytics", starter: false, professional: true, enterprise: true },
                  { feature: "API Access", starter: false, professional: true, enterprise: true },
                  { feature: "Custom Workflows", starter: false, professional: true, enterprise: true },
                  { feature: "Priority Support", starter: false, professional: true, enterprise: true },
                  { feature: "Dedicated Account Manager", starter: false, professional: false, enterprise: true },
                  { feature: "Custom Integrations", starter: false, professional: false, enterprise: true },
                  { feature: "SLA Guarantee", starter: false, professional: false, enterprise: true },
                  { feature: "On-Premise Deployment", starter: false, professional: false, enterprise: true }
                ].map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{row.feature}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? (
                          <CheckIcon className="w-5 h-5 text-primary-600 mx-auto" />
                        ) : (
                          <XMarkIcon className="w-5 h-5 text-gray-300 mx-auto" />
                        )
                      ) : (
                        row.starter
                      )}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600 bg-primary-50/30">
                      {typeof row.professional === 'boolean' ? (
                        row.professional ? (
                          <CheckIcon className="w-5 h-5 text-primary-600 mx-auto" />
                        ) : (
                          <XMarkIcon className="w-5 h-5 text-gray-300 mx-auto" />
                        )
                      ) : (
                        row.professional
                      )}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                      {typeof row.enterprise === 'boolean' ? (
                        row.enterprise ? (
                          <CheckIcon className="w-5 h-5 text-primary-600 mx-auto" />
                        ) : (
                          <XMarkIcon className="w-5 h-5 text-gray-300 mx-auto" />
                        )
                      ) : (
                        row.enterprise
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container px-4 mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-primary-100"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <QuestionMarkCircleIcon className="w-8 h-8 text-primary-600" />
            </motion.div>
            <motion.h2
              className="text-3xl font-bold text-gray-900 md:text-4xl mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Frequently Asked Questions
            </motion.h2>
            <motion.p
              className="text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Have questions? We have answers.
            </motion.p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>

          <motion.div
            className="mt-12 text-center p-8 bg-gray-50 rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-2">Still have questions?</h3>
            <p className="text-gray-600 mb-4">Our team is here to help you find the right solution.</p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 text-base font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-all duration-300"
            >
              Contact Support
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-r from-secondary-600 via-secondary-700 to-secondary-800">
        <div className="container px-4 mx-auto relative z-20">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              className="mb-6 text-3xl font-bold text-white sm:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Ready to Get Started?
            </motion.h2>
            <motion.p
              className="mb-10 text-xl text-white/80"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Join thousands of businesses that trust our platform. Start your free trial today.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to="/register"
                className="inline-flex items-center px-8 py-4 text-lg font-medium text-secondary-700 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-all duration-300 group"
              >
                <span>Start Free Trial</span>
                <ArrowLongRightIcon className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PricingPage;
