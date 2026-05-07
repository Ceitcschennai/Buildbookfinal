import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  SparklesIcon,
  UserGroupIcon,
  RocketLaunchIcon,
  HeartIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  ArrowLongRightIcon,
  TrophyIcon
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

const ValueCard = ({ icon, title, description }) => (
  <motion.div
    className="relative p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
    variants={fadeInUp}
    whileHover={{ y: -5 }}
  >
    <div className="flex items-center justify-center w-14 h-14 mb-6 text-white bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl shadow-lg transform group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
    <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary-600 to-secondary-500 group-hover:w-full transition-all duration-300"></div>
  </motion.div>
);

const TeamMember = ({ name, role, image, bio }) => (
  <motion.div
    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
    variants={fadeInUp}
    whileHover={{ y: -8 }}
  >
    <div className="relative h-64 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
      <p className="text-primary-600 font-medium mb-3">{role}</p>
      <p className="text-gray-600 text-sm">{bio}</p>
    </div>
  </motion.div>
);

const StatCard = ({ number, label, suffix = "" }) => (
  <motion.div
    className="text-center"
    initial={{ opacity: 0, scale: 0.5 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <div className="text-5xl font-extrabold text-white mb-2">
      {number}{suffix}
    </div>
    <div className="text-primary-100 text-lg">{label}</div>
  </motion.div>
);

function AboutPage() {
  const values = [
    {
      icon: <LightBulbIcon className="w-7 h-7" />,
      title: "Innovation",
      description: "We constantly push boundaries to deliver cutting-edge solutions that solve real business problems."
    },
    {
      icon: <ShieldCheckIcon className="w-7 h-7" />,
      title: "Integrity",
      description: "We build trust through transparency, honesty, and ethical business practices in everything we do."
    },
    {
      icon: <UserGroupIcon className="w-7 h-7" />,
      title: "Customer Focus",
      description: "Our customers' success is our success. We listen, adapt, and deliver solutions that exceed expectations."
    },
    {
      icon: <HeartIcon className="w-7 h-7" />,
      title: "Passion",
      description: "We're passionate about technology and its power to transform businesses and improve lives."
    },
    {
      icon: <RocketLaunchIcon className="w-7 h-7" />,
      title: "Excellence",
      description: "We strive for excellence in every product, service, and interaction with our customers."
    },
    {
      icon: <TrophyIcon className="w-7 h-7" />,
      title: "Collaboration",
      description: "We believe in the power of teamwork and partnerships to achieve extraordinary results."
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Chief Executive Officer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      bio: "20+ years of experience in enterprise software, leading teams to build innovative solutions."
    },
    {
      name: "Michael Chen",
      role: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      bio: "Tech visionary with expertise in cloud architecture and scalable system design."
    },
    {
      name: "Emily Rodriguez",
      role: "VP of Product",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      bio: "Product strategist focused on creating user-centric solutions that drive business value."
    },
    {
      name: "David Kim",
      role: "VP of Engineering",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      bio: "Engineering leader passionate about building high-performing teams and robust systems."
    }
  ];

  const milestones = [
    { year: "2018", event: "CeiTCS BuildBook founded with a vision to simplify business operations" },
    { year: "2019", event: "Launched our first product: Employee Management System" },
    { year: "2020", event: "Reached 500 customers and expanded to international markets" },
    { year: "2021", event: "Introduced AI-powered analytics and automation features" },
    { year: "2022", event: "Achieved 10,000+ users across 50+ countries" },
    { year: "2023", event: "Recognized as a leader in HR Tech by industry analysts" },
    { year: "2024", event: "Launched integrated suite with 6 comprehensive solutions" },
    { year: "2025", event: "Continuing to innovate and serve businesses worldwide" }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
        <div className="absolute inset-0 z-0">
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="about-pattern" patternUnits="userSpaceOnUse" width="100" height="100">
                <circle cx="50" cy="50" r="2" fill="rgba(255, 255, 255, 0.2)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#about-pattern)" />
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
              About CeiTCS BuildBook
            </motion.div>

            <motion.h1
              className="mb-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, type: "spring" }}
            >
              Building the Future of
              <br />
              <span className="relative inline-block mt-2">
                <span className="relative z-10 text-secondary-300">Business Software</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-secondary-500/20 -z-10 skew-x-3"></span>
              </span>
            </motion.h1>

            <motion.p
              className="max-w-2xl mx-auto mb-10 text-xl text-primary-100/90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              We're on a mission to empower businesses of all sizes with powerful,
              intuitive software that drives efficiency, productivity, and growth.
            </motion.p>
          </div>
        </div>

        <div className="absolute -bottom-16 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-auto">
            <path fill="#ffffff" fillOpacity="1" d="M0,192L40,197.3C80,203,160,213,240,197.3C320,181,400,139,480,149.3C560,160,640,224,720,218.7C800,213,880,139,960,122.7C1040,107,1120,149,1200,181.3C1280,213,1360,235,1400,245.3L1440,256L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="container px-4 mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              className="bg-gradient-to-br from-primary-50 to-white p-10 rounded-2xl shadow-lg"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center justify-center w-16 h-16 mb-6 text-white bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl shadow-lg">
                <RocketLaunchIcon className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                To democratize access to enterprise-grade business software, making powerful
                tools accessible and affordable for organizations of all sizes. We believe
                every business deserves the technology to succeed in the digital age.
              </p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-secondary-50 to-white p-10 rounded-2xl shadow-lg"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center justify-center w-16 h-16 mb-6 text-white bg-gradient-to-br from-secondary-600 to-secondary-700 rounded-xl shadow-lg">
                <SparklesIcon className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                To become the world's most trusted platform for business software solutions,
                known for innovation, reliability, and exceptional customer success. We
                envision a future where technology seamlessly enhances every aspect of business operations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-r from-primary-700 via-primary-600 to-primary-800">
        <div className="absolute inset-0 opacity-20">
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="stats-pattern" patternUnits="userSpaceOnUse" width="50" height="50">
                <circle cx="25" cy="25" r="1" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#stats-pattern)" />
          </svg>
        </div>

        <div className="container px-4 mx-auto max-w-6xl relative z-10">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white md:text-4xl mb-4">
              Impact by the Numbers
            </h2>
            <p className="text-primary-100 text-lg">
              Our commitment to excellence reflected in our growth and customer satisfaction
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="10,000" label="Active Users" suffix="+" />
            <StatCard number="50" label="Countries" suffix="+" />
            <StatCard number="99.9" label="Uptime" suffix="%" />
            <StatCard number="24/7" label="Support" />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <motion.span
              className="inline-block px-4 py-1.5 text-sm font-semibold tracking-wider text-primary-700 uppercase bg-primary-100 rounded-full mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Core Values
            </motion.span>
            <motion.h2
              className="text-3xl font-bold text-gray-900 md:text-4xl mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              What Drives Us Forward
            </motion.h2>
            <motion.p
              className="max-w-2xl mx-auto text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              These values guide every decision we make and shape the culture of our organization
            </motion.p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            {values.map((value, index) => (
              <ValueCard key={index} {...value} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="container px-4 mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <motion.h2
              className="text-3xl font-bold text-gray-900 md:text-4xl mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Journey
            </motion.h2>
            <motion.p
              className="text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Key milestones that shaped our company
            </motion.p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-600 to-secondary-600"></div>

            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                className={`flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="text-2xl font-bold text-primary-600 mb-2">{milestone.year}</div>
                    <p className="text-gray-700">{milestone.event}</p>
                  </div>
                </div>
                <div className="w-2/12 flex justify-center">
                  <div className="w-6 h-6 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                </div>
                <div className="w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <motion.span
              className="inline-block px-4 py-1.5 text-sm font-semibold tracking-wider text-secondary-700 uppercase bg-secondary-100 rounded-full mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Leadership Team
            </motion.span>
            <motion.h2
              className="text-3xl font-bold text-gray-900 md:text-4xl mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Meet the People Behind BuildBook
            </motion.h2>
            <motion.p
              className="max-w-2xl mx-auto text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our experienced leadership team is dedicated to driving innovation and delivering exceptional value
            </motion.p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            {team.map((member, index) => (
              <TeamMember key={index} {...member} />
            ))}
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
              Join Us on Our Journey
            </motion.h2>
            <motion.p
              className="mb-10 text-xl text-white/80"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Be part of a community that's transforming how businesses operate worldwide
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-secondary-700 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-all duration-300 group"
              >
                <span>Get Started Today</span>
                <ArrowLongRightIcon className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white border border-white/50 rounded-lg backdrop-blur-sm bg-white/10 hover:bg-white/20 transition-all duration-300"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
