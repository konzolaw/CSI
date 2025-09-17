'use client';

import { motion } from 'framer-motion';
import { Heart, CreditCard, Smartphone, Building, BookOpen, Home, Utensils, GraduationCap, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Donate() {
  const donationMethods = [
    {
      icon: Smartphone,
      title: "M-Pesa Paybill",
      details: [
        "Paybill Number: 522533",
        "Account Number: Your Phone Number",
        "Amount: Any amount you wish to give"
      ],
      description: "Quick and secure mobile money transfer"
    },
    {
      icon: Building,
      title: "Bank Transfer",
      details: [
        "Bank: Equity Bank Kenya",
        "Account Name: Comrade Support Initiative",
        "Account Number: 1234567890",
        "Branch: JKUAT Branch"
      ],
      description: "Direct bank transfer for larger donations"
    },
    {
      icon: CreditCard,
      title: "Crowdfunding Pages",
      details: [
        "GoFundMe: gofundme.com/csi-jkuat",
        "PayPal: donate@comradesupportinitiative.org",
        "Online Banking: Available 24/7"
      ],
      description: "International and online donation options"
    }
  ];

  const impactAreas = [
    {
      icon: BookOpen,
      title: "Emergency Support",
      description: "Immediate help for students facing crises - food, shelter, and basic needs",
      amount: "KSh 500 - 2,000"
    },
    {
      icon: GraduationCap,
      title: "Education Support",
      description: "School fees, textbooks, and educational materials for struggling students",
      amount: "KSh 1,000 - 10,000"
    },
    {
      icon: Utensils,
      title: "Food Security",
      description: "Daily meals and nutrition programs for food-insecure students",
      amount: "KSh 200 - 1,500"
    },
    {
      icon: Home,
      title: "Housing Assistance",
      description: "Accommodation support for students without safe housing",
      amount: "KSh 2,000 - 8,000"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section 
        className="py-20 relative"
        style={{
          backgroundImage: 'url("/hero_bg.jpg")',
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
              <h1 className="text-4xl md:text-6xl font-bold text-black px-4">
                <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Donate</span> Today
              </h1>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-black max-w-4xl mx-auto leading-relaxed">
              Every gift matters. Your donation funds immediate emergency support and long-term programs 
              that help students finish school and build skills for a better future.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Donation Content */}
      <section className="py-20 bg-white">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="w-32 h-32 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <Heart className="h-16 w-16 text-white" />
            </div>
            
            <p className="text-xl text-gray-900 max-w-4xl mx-auto leading-relaxed mb-12">
              Every gift matters. Your donation funds immediate emergency support and long-term programs 
              that help students finish school and build skills for a better future. Donate securely via 
              M-Pesa, bank transfer or crowdfunding pages.
            </p>
          </motion.div>

          {/* Ways to Give */}
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center mb-6">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                  Ways to <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Give</span>
                </h2>
                <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {donationMethods.map((method, index) => {
                const IconComponent = method.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/90 backdrop-blur-sm rounded-xl p-8 border border-gray-200 hover:scale-105 hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 text-center group-hover:text-red-600 transition-colors duration-300">
                      {method.title}
                    </h3>
                    <p className="text-gray-900 text-center mb-6 group-hover:text-gray-800 transition-colors duration-300">
                      {method.description}
                    </p>
                    <div className="space-y-2">
                      {method.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-sm text-gray-900 font-medium text-center">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas */}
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
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-white px-4">
                Your Impact
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              See how your donation directly helps JKUAT students and community members
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {impactAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/90 backdrop-blur-sm rounded-xl p-8 hover:scale-105 transition-all duration-300 group cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors duration-300">
                        {area.title}
                      </h3>
                      <p className="text-gray-900 mb-4 group-hover:text-gray-800 transition-colors duration-300">
                        {area.description}
                      </p>
                      <div className="bg-gradient-to-r from-red-50 to-orange-50 px-4 py-2 rounded-lg">
                        <span className="text-sm font-semibold text-red-600">
                          Suggested: {area.amount}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-orange-500">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join our community of supporters who believe in the power of mutual aid and education. 
              Every donation, no matter the size, creates ripples of positive change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-red-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-flex items-center gap-3 justify-center"
              >
                <Heart className="h-5 w-5" />
                Donate Now
              </motion.button>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-red-600 transition-all duration-300 inline-flex items-center gap-3 justify-center"
              >
                Get Involved
                <ArrowRight className="h-5 w-5" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}