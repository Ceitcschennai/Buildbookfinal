import axios from"axios";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  CheckCircleIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  ArrowLongRightIcon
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

const ContactInfoCard = ({ icon, title, info, subInfo }) => (
  <motion.div
    className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 group"
    variants={fadeInUp}
    whileHover={{ y: -5 }}
  >
    <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white transform group-hover:scale-110 transition-all duration-300 mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-700 font-medium mb-1">{info}</p>
    {subInfo && <p className="text-gray-600 text-sm">{subInfo}</p>}
  </motion.div>
);


const OfficeCard = ({ city, address, phone, email }) => (
  <motion.div
    className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-100"
    variants={fadeInUp}
    whileHover={{ y: -3 }}
  >
    <h4 className="text-xl font-bold text-gray-900 mb-4">{city}</h4>
    <div className="space-y-3">
      <div className="flex items-start">
        <MapPinIcon className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
        <p className="text-gray-600 text-sm">{address}</p>
      </div>
      <div className="flex items-center">
        <PhoneIcon className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0" />
        <p className="text-gray-600 text-sm">{phone}</p>
      </div>
      <div className="flex items-center">
        <EnvelopeIcon className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0" />
        <p className="text-gray-600 text-sm">{email}</p>
      </div>
    </div>
  </motion.div>
);

function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    interest: 'general'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (formData.phone && !/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number is invalid';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) {
    return;
  }

  setIsSubmitting(true);

  try {

    const response = await axios.post(
      "https://buildbookfinal.vercel.app/api/contact",
      formData
    );

    console.log("Server Response:", response.data);

    setIsSubmitted(true);
    setIsSubmitting(false);

    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      subject: "",
      message: "",
      interest: "general"
    });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);

  } catch (error) {

    console.error("Error submitting form:", error);
    setIsSubmitting(false);

  }
};

  const contactInfo = [
    {
      icon: <EnvelopeIcon className="w-6 h-6" />,
      title: "Email Us",
      info: "ceitcschennai@gmail.com",
      subInfo: "We'll respond within 24 hours"
    },
    {
      icon: <PhoneIcon className="w-6 h-6" />,
      title: "Call Us",
      info: "9791424421",
      subInfo: "Mon-Fri, 9am-6pm"
    },
    {
      icon: <MapPinIcon className="w-6 h-6" />,
      title: "Visit Us",
      info: "36, Ranganathan nagar,",
      subInfo: "Selaiyur, Tambaram, Chennai"
    },
    {
      icon: <ClockIcon className="w-6 h-6" />,
      title: "Business Hours",
      info: "Monday - Friday",
      subInfo: "9:00 AM - 6:00 PM IST"
    }
  ];

  const offices = [
    {
      city: "Chennai",
      address: "36, Ranganathan nagar, Selaiyur, Tambaram, Chennai - 600073",
      phone: " +91 9791424421",
      email: "ceitcschennai@gmail.com"
    },
    {
      city: "Dubai",
      address: "456 Tech Avenue, Muscat, Oman",
      phone: "+971 54 531 3855",
      email: "dubai@ceitcs.com"
    },
    {
      city: "London",
      address: "789 Innovation Road, London, EC2A 4BX, UK",
      phone: "+44 20 1234 5678",
      email: "london@ceitcs.com"
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
        <div className="absolute inset-0 z-0">
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="contact-pattern" patternUnits="userSpaceOnUse" width="100" height="100">
                <circle cx="50" cy="50" r="2" fill="rgba(255, 255, 255, 0.2)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#contact-pattern)" />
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
              Get in Touch
            </motion.div>

            <motion.h1
              className="mb-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, type: "spring" }}
            >
              Let's Start a
              <br />
              <span className="relative inline-block mt-2">
                <span className="relative z-10 text-secondary-300">Conversation</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-secondary-500/20 -z-10 skew-x-3"></span>
              </span>
            </motion.h1>

            <motion.p
              className="max-w-2xl mx-auto mb-10 text-xl text-primary-100/90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Have questions about our products or need assistance? Our team is here to help.
              Reach out and we'll get back to you as soon as possible.
            </motion.p>
          </div>
        </div>

        <div className="absolute -bottom-16 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-auto">
            <path fill="#ffffff" fillOpacity="1" d="M0,192L40,197.3C80,203,160,213,240,197.3C320,181,400,139,480,149.3C560,160,640,224,720,218.7C800,213,880,139,960,122.7C1040,107,1120,149,1200,181.3C1280,213,1360,235,1400,245.3L1440,256L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white -mt-8">
        <div className="container px-4 mx-auto max-w-6xl">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {contactInfo.map((info, index) => (
              <ContactInfoCard key={index} {...info} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Form and Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              className="bg-white rounded-2xl shadow-xl p-8 lg:p-10"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              {isSubmitted && (
                <motion.div
                  className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <CheckCircleIcon className="w-6 h-6 text-green-600 mr-3 flex-shrink-0" />
                  <p className="text-green-800 font-medium">
                    Thank you! Your message has been sent successfully. We'll get back to you soon.
                  </p>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                        errors.firstName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="John"
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                        errors.lastName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Doe"
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="john.doe@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                        errors.phone ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="+1 (555) 000-0000"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="interest" className="block text-sm font-semibold text-gray-700 mb-2">
                    I'm Interested In *
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="sales">Sales & Pricing</option>
                    <option value="support">Technical Support</option>
                    <option value="demo">Schedule a Demo</option>
                    <option value="partnership">Partnership Opportunities</option>
                    <option value="careers">Careers</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                      errors.subject ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="How can we help?"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 resize-none ${
                      errors.message ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Tell us more about your needs..."
                  ></textarea>
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                  )}
                  <p className="mt-1 text-sm text-gray-500">
                    Minimum 10 characters ({formData.message.length}/10)
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg hover:from-primary-700 hover:to-primary-800 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowLongRightIcon className="w-5 h-5 ml-2" />
                    </>
                  )}
                </button>

                <p className="text-sm text-gray-500 text-center">
                  By submitting this form, you agree to our Privacy Policy and Terms of Service.
                </p>
              </form>
            </motion.div>

            {/* Map and Additional Info */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Map */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0197073240455!2d-122.41941708468186!3d37.774929779759206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sSan%20Francisco%2C%20CA%2C%20USA!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                ></iframe>
              </div>

              {/* Quick Help Box */}
              <div className="bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-primary-600 to-primary-700 text-white mr-4">
                    <ChatBubbleLeftRightIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Quick Help</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Before You Contact Us</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">
                          Check our <a href="/faq" className="text-primary-600 hover:underline font-medium">FAQ page</a> for quick answers
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">
                          Browse our <a href="/documentation" className="text-primary-600 hover:underline font-medium">documentation</a> and tutorials
                        </span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircleIcon className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 text-sm">
                          Join our <a href="/community" className="text-primary-600 hover:underline font-medium">community forum</a> for peer support
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">Need Immediate Help?</h4>
                    <div className="space-y-3">
                      <a 
                        href="/support" 
                        className="flex items-center justify-between p-3 bg-white rounded-lg hover:shadow-md transition-shadow duration-200 group"
                      >
                        <div className="flex items-center">
                          <DocumentTextIcon className="w-5 h-5 text-primary-600 mr-3" />
                          <span className="text-gray-700 font-medium">Help Center</span>
                        </div>
                        <ArrowLongRightIcon className="w-5 h-5 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all duration-200" />
                      </a>
                      
                      <a 
                        href="/live-chat" 
                        className="flex items-center justify-between p-3 bg-white rounded-lg hover:shadow-md transition-shadow duration-200 group"
                      >
                        <div className="flex items-center">
                          <ChatBubbleLeftRightIcon className="w-5 h-5 text-primary-600 mr-3" />
                          <span className="text-gray-700 font-medium">Live Chat</span>
                        </div>
                        <span className="px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">Online</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response Time Info */}
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                  <ClockIcon className="w-5 h-5 text-primary-600 mr-2" />
                  Expected Response Times
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">General Inquiries</span>
                    <span className="font-semibold text-gray-900">24 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Sales Questions</span>
                    <span className="font-semibold text-gray-900">12 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Technical Support</span>
                    <span className="font-semibold text-gray-900">4-6 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Enterprise Clients</span>
                    <span className="font-semibold text-primary-600">Priority</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20 bg-white">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <motion.span
              className="inline-block px-4 py-1.5 text-sm font-semibold tracking-wider text-primary-700 uppercase bg-primary-100 rounded-full mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Locations
            </motion.span>
            <motion.h2
              className="text-3xl font-bold text-gray-900 md:text-4xl mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Visit Our Offices
            </motion.h2>
            <motion.p
              className="max-w-2xl mx-auto text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              We have offices around the world to serve you better
            </motion.p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {offices.map((office, index) => (
              <OfficeCard key={index} {...office} />
            ))}
          </motion.div>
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
              Our support team is ready to answer any questions and help you find the perfect solution for your business.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <a
                href="tel:+15551234567"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-secondary-700 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-all duration-300 group"
              >
                <PhoneIcon className="w-5 h-5 mr-2" />
                <span>Call Us Now</span>
              </a>
              <a
                href="#contact-form"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('firstName')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  document.getElementById('firstName')?.focus();
                }}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white border border-white/50 rounded-lg backdrop-blur-sm bg-white/10 hover:bg-white/20 transition-all duration-300"
              >
                Send a Message
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
