'use client';

import { motion } from 'framer-motion';
import { Quote, Star, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function SuccessStories() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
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
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h1 className="text-4xl md:text-6xl font-bold text-white px-4">
                Success <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Stories</span>
              </h1>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
              Inspiring transformations are happening every day in our community. Our success stories are coming soon!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-20 bg-white">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="max-w-4xl mx-auto">
              <div className="w-32 h-32 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-8">
                <Star className="h-16 w-16 text-white" />
              </div>
              
              <div className="flex items-center justify-center mb-6">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                  Amazing Stories Are Coming Soon!
                </h2>
                <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
              </div>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We&apos;re currently documenting the incredible transformations happening within our JKUAT community. 
                From students overcoming academic challenges to families achieving financial stability, 
                these inspiring stories will showcase the real impact of our collective support.
              </p>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="p-6 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl border border-red-200 hover:scale-105 transform transition-all duration-500 ease-in-out group cursor-pointer"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Quote className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors duration-300">Student Success</h3>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Stories of academic achievement and personal growth through our support programs.</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 hover:scale-105 transform transition-all duration-500 ease-in-out group cursor-pointer"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Quote className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">Community Impact</h3>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">How our collective efforts are transforming lives and building stronger communities.</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200 hover:scale-105 transform transition-all duration-500 ease-in-out group cursor-pointer"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Quote className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">Partnership Wins</h3>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Success stories from our partnerships and collaborative initiatives.</p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-r from-gray-50 to-gray-100 p-8 rounded-xl"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Be Part of Our Success Stories</h3>
                <p className="text-lg text-gray-600 mb-6">
                  Every journey begins with a single step. If you&apos;re a JKUAT student or community member 
                  facing challenges, don&apos;t face them alone. Reach out to us, and let&apos;s write your success story together.
                </p>
                <motion.a
                  href="/contact"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:-translate-y-2 hover:scale-110 inline-flex items-center gap-3"
                >
                  Share Your Story
                  <ArrowRight className="h-5 w-5" />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
