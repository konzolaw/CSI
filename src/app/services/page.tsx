'use client';

import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Home, 
  Utensils, 
  Laptop, 
  Briefcase, 
  TrendingUp,
  Handshake,
  DollarSign,
  Users,
  Phone,
  Shield,
  ArrowRight,
  Building,
  Eye,
  Award,
  Calendar,
  Sprout,
  Printer,
  RefreshCw
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function Services() {
  const studentServices = [
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: "Education Support",
      description: "Funds prioritized for tuition blocks that prevent de-registration",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: "Rent & Housing",
      description: "Short-term grants, landlord negotiations, and affordable hostel referrals",
      color: "from-blue-500 to-indigo-500"
    },
    {
      icon: <Utensils className="h-8 w-8" />,
      title: "Meals",
      description: "Meal vouchers for CSI canteen or partner vendors, plus emergency food parcels",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Laptop className="h-8 w-8" />,
      title: "Digital Access",
      description: "Laptop lending, internet data top-ups, and computer lab hours for academic use",
      color: "from-purple-500 to-indigo-500"
    },
    {
      icon: <Briefcase className="h-8 w-8" />,
      title: "Work-Study Program",
      description: "Earn stipends, meal credits, or support allowance through campus work opportunities",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Capacity Building",
      description: "Monthly workshops on financial literacy, business startup, CV clinics, and mental health",
      color: "from-emerald-500 to-green-500"
    }
  ];

  const partnerBenefits = [
    {
      icon: <Eye className="h-6 w-6" />,
      title: "Brand Visibility",
      description: "Feature on website, banners & event materials"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Co-hosting Opportunities",
      description: "Joint workshops & student engagement events"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Impact Reports",
      description: "Detailed reports & public acknowledgement"
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "Appreciation Events",
      description: "Annual partner recognition ceremony"
    }
  ];

  const revenueStreams = [
    {
      icon: <Sprout className="h-8 w-8" />,
      title: "Campus Agriculture",
      description: "Small plots, greenhouse units, poultry & dairy goats plus hydroponics",
      details: "70% reinvested, 30% for bursaries"
    },
    {
      icon: <Utensils className="h-8 w-8" />,
      title: "CSI Canteen",
      description: "Profitable food service supporting student nutrition needs",
      details: "Fresh produce from our farms"
    },
    {
      icon: <Printer className="h-8 w-8" />,
      title: "Printing Services",
      description: "Affordable printing & photocopy services for students",
      details: "Convenient campus location"
    },
    {
      icon: <RefreshCw className="h-8 w-8" />,
      title: "Electronics Hub",
      description: "Refurbished laptops sold at low cost to students",
      details: "Quality guaranteed devices"
    }
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />

      {/* Hero Section with Background */}
      <section 
        className="py-20 relative"
        style={{
          backgroundImage: 'url("/green.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h1 className="text-4xl md:text-6xl font-bold text-white px-4">
                Our <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Services</span>
              </h1>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
              Comprehensive support for JKUAT students through education, housing, nutrition, digital access, and capacity building programs that ensure no comrade is left behind.
            </p>
            <div className="mt-8">
              <Link href="/contact">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:-translate-y-2 hover:scale-110 inline-flex items-center gap-3"
                >
                  Get Support Now
                  <ArrowRight className="h-5 w-5" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Student Services Section */}
      <section className="py-20 bg-white">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                Services for Students
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive support addressing the core challenges facing JKUAT students
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {studentServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white rounded-xl border border-gray-200 hover:scale-105 transform transition-all duration-500 ease-in-out group cursor-pointer text-center"
              >
                <div className={`bg-gradient-to-r ${service.color} p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-red-600 transition-colors duration-300">{service.title}</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Benefits Section */}
      <section 
        className="py-20 relative"
        style={{
          backgroundImage: 'url("/green.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-white px-4">
                Partnership Benefits
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              What we offer our valued partners and supporters
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnerBenefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 hover:scale-105 transform transition-all duration-500 ease-in-out group cursor-pointer text-center"
              >
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-white mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-orange-300 transition-colors duration-300">{benefit.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">{benefit.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/contact">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 inline-flex items-center gap-3"
              >
                Become a Partner
                <Handshake className="h-5 w-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Sustainability & Revenue Model Section */}
      <section className="py-20 bg-white">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                Sustainability Model
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Building long-term sustainability through diversified revenue streams and self-reliance
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {revenueStreams.map((stream, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white rounded-xl border border-gray-200 hover:scale-105 transform transition-all duration-500 ease-in-out group cursor-pointer text-center"
              >
                <div className="bg-gradient-to-r from-red-500 to-orange-500 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {stream.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">{stream.title}</h3>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">{stream.description}</p>
                <p className="text-orange-600 text-xs font-semibold">{stream.details}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 p-8 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-200"
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">Work-Study Model</h3>
            <p className="text-lg mb-6 max-w-3xl mx-auto text-gray-700 text-center">
              Students earn stipends, meal credits, or support allowances through campus work on farms, 
              canteen operations, or printing services. This reduces direct cash payouts while building valuable skills.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-lg">
                <span className="font-semibold">Farm Work</span>
              </div>
              <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-lg">
                <span className="font-semibold">Canteen Operations</span>
              </div>
              <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-lg">
                <span className="font-semibold">Printing Services</span>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-lg">
                <span className="font-semibold">Admin Support</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Risk Management Section */}
      <section 
        className="py-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/green.jpg')"
        }}
      >
        <div className="absolute inset-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Risk Management
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-6"></div>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Proactive planning and mitigation strategies for operational continuity
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
            >
              <DollarSign className="h-8 w-8 text-yellow-400 mb-4" />
              <h3 className="text-lg font-bold text-white mb-3">Funding Shortfall</h3>
              <p className="text-white/80 text-sm">Diversify donors & build reserve funds for stability</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
            >
              <Shield className="h-8 w-8 text-green-400 mb-4" />
              <h3 className="text-lg font-bold text-white mb-3">Climate Risk</h3>
              <p className="text-white/80 text-sm">Greenhouse protection for agricultural sustainability</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
            >
              <Award className="h-8 w-8 text-blue-400 mb-4" />
              <h3 className="text-lg font-bold text-white mb-3">Reputational Risk</h3>
              <p className="text-white/80 text-sm">Regular reports & clear selection criteria</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
            >
              <Building className="h-8 w-8 text-purple-400 mb-4" />
              <h3 className="text-lg font-bold text-white mb-3">Political Pressure</h3>
              <p className="text-white/80 text-sm">Enforce non-partisanship & documented partnerships</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
            >
              <Users className="h-8 w-8 text-orange-400 mb-4" />
              <h3 className="text-lg font-bold text-white mb-3">Operational Risk</h3>
              <p className="text-white/80 text-sm">Trained staff & backups for critical roles</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
            >
              <Phone className="h-8 w-8 text-red-400 mb-4" />
              <h3 className="text-lg font-bold text-white mb-3">Emergency Response</h3>
              <p className="text-white/80 text-sm">24/7 hotline & rapid response protocols</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sustainability & Revenue Model Section */}
      <section 
        className="py-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/white.jpg')"
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Sustainable Operations
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Building long-term sustainability through diversified revenue streams and strategic partnerships
            </p>
          </motion.div>

          {/* Campus Agriculture Strategy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/90 backdrop-blur-sm p-8 rounded-xl shadow-lg mb-12"
          >
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white mr-6">
                <Sprout className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Campus Agriculture Strategy</h3>
                <p className="text-gray-600">Small plots, greenhouse units, poultry & dairy goats + hydroponics demo</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Outputs</h4>
                <p className="text-green-700">Vegetables for the canteen & surplus sold to campus & local market</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Income Distribution</h4>
                <p className="text-blue-700">70% reinvested into farm & CSI operations; 30% reserved for bursaries and emergency fund</p>
              </div>
            </div>
          </motion.div>

          {/* Other Revenue Streams */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg text-center"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center text-white mx-auto mb-4">
                <Utensils className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">CSI Canteen</h4>
              <p className="text-gray-600 text-sm">Profits from campus dining services</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg text-center"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white mx-auto mb-4">
                <Printer className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Print Services</h4>
              <p className="text-gray-600 text-sm">Printing & photocopy services for students</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg text-center"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white mx-auto mb-4">
                <RefreshCw className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Electronics Hub</h4>
              <p className="text-gray-600 text-sm">Refurbished laptops sold at low cost</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg text-center"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-lg flex items-center justify-center text-white mx-auto mb-4">
                <Handshake className="h-6 w-6" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Fundraising</h4>
              <p className="text-gray-600 text-sm">Annual events & corporate CSR deals</p>
            </motion.div>
          </div>

          {/* Work-Study Model */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-xl"
          >
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white mr-6">
                <Briefcase className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Work-Study Model</h3>
                <p className="text-gray-600">Students earn small stipends or meal credits for assigned hours</p>
              </div>
            </div>
            <p className="text-gray-700">
              This reduces direct cash payouts while building valuable skills and creating a sustainable support system within our community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section 
        className="py-20 relative"
        style={{
          backgroundImage: 'url("/stories_bg.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-white px-4">
                Join Our Mission
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
              Whether you need support or want to partner with us, we&apos;re here to help build a stronger JKUAT community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:-translate-y-2 hover:scale-110 inline-flex items-center gap-3"
                >
                  Request Support
                  <ArrowRight className="h-5 w-5" />
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gradient-to-r hover:from-red-500 hover:to-orange-500 hover:border-orange-500 transition-all duration-300 transform hover:-translate-y-2 hover:scale-110"
                >
                  Become a Partner
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
