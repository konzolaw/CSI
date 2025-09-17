'use client';

import { HandHeart, ArrowRight, GraduationCap, Home as HomeIcon, Utensils, Laptop, Briefcase, UserCheck, Eye, Star } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section 
        className="relative h-[75vh] flex items-center w-full"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("/hero_bg.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          margin: 0,
          padding: 0
        }}
      >
        {/* Hero Image Layer */}
        <div className="absolute bottom-0 -left-4 sm:-left-6 lg:-left-8 z-0 w-full h-3/4 md:w-3/4 md:h-full">
          <Image 
            src="/hero.png" 
            alt="Hero"
            fill
            className="object-contain opacity-80"
            style={{
              objectPosition: 'bottom left'
            }}
            priority
          />
        </div>
        
        {/* Content Layer */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center md:text-right">
            {/* Mobile Layout */}
            <div className="block md:hidden space-y-6">
              {/* SUPPORTING text for mobile */}
              <h1 className="font-bold">
                <span 
                  className="block text-white text-5xl sm:text-6xl"
                  style={{
                    letterSpacing: '0.1em',
                    textAlign: 'center'
                  }}
                >
                  {['S','U','P','P','O','R','T','I','N','G'].map((letter, index) => (
                    <span
                      key={index}
                      style={{
                        textShadow: `
                          3px 3px 0px rgba(0,0,0,0.8),
                          4px 4px 0px rgba(0,0,0,0.6),
                          5px 5px 0px rgba(0,0,0,0.4),
                          6px 6px 10px rgba(0,0,0,0.8)
                        `,
                        background: `linear-gradient(45deg, ${index % 2 === 0 ? '#f8f8f8' : '#e8e8e8'} 0%, ${index % 2 === 0 ? '#e8e8e8' : '#f8f8f8'} 100%)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.5))',
                        display: 'inline-block'
                      }}
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              </h1>

              {/* COMRADES text for mobile */}
              <div className="text-center">
                <span className="inline-block text-red-400 text-4xl sm:text-5xl px-4 py-2"
                  style={{
                    textShadow: `
                      2px 2px 0px rgba(139,0,0,0.8),
                      3px 3px 0px rgba(139,0,0,0.6),
                      4px 4px 0px rgba(139,0,0,0.4),
                      5px 5px 8px rgba(0,0,0,0.8)
                    `,
                    letterSpacing: '0.1em',
                    background: 'rgba(220, 38, 38, 0.2)',
                    WebkitBackgroundClip: 'unset',
                    WebkitTextFillColor: '#ef4444',
                    backgroundClip: 'unset',
                    filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.5))',
                    borderRadius: '8px'
                  }}>
                  COMRADES
                </span>
              </div>

              {/* IN THEIR TIME OF NEED text for mobile */}
              <div className="text-center">
                <span className="inline-block text-white text-2xl sm:text-3xl px-4 py-2"
                  style={{
                    textShadow: `
                      2px 2px 0px rgba(0,0,0,0.8),
                      3px 3px 0px rgba(0,0,0,0.6),
                      4px 4px 6px rgba(0,0,0,0.8)
                    `,
                    letterSpacing: '0.05em',
                    background: 'rgba(0, 0, 0, 0.4)',
                    WebkitBackgroundClip: 'unset',
                    WebkitTextFillColor: 'white',
                    backgroundClip: 'unset',
                    filter: 'drop-shadow(1px 1px 3px rgba(0,0,0,0.5))',
                    borderRadius: '8px'
                  }}>
                  IN THEIR TIME OF NEED
                </span>
              </div>

              {/* Paragraph text for mobile */}
              <p className="text-lg text-gray-200 text-center max-w-lg mx-auto">
                Building a community where solidarity isn&apos;t just a word, but a lived reality. 
                Together, we create networks of mutual aid and support that strengthen collective resilience among JKUAT comrades.
                Giving them an opportunity to continue with school without the risk of dropping out due to high cost of living.
              </p>

              {/* Buttons for mobile */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <a 
                  href="/contact" 
                  className="text-white px-6 py-3 rounded-lg text-base font-semibold hover:text-red-500 hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center gap-2 justify-center border-2 border-transparent hover:border-red-500"
                  style={{
                    background: 'linear-gradient(to right, rgb(239 68 68), rgb(249 115 22))',
                    boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(to right, rgb(239 68 68), rgb(249 115 22))';
                  }}
                >
                  Join the Movement
                  <ArrowRight className="h-4 w-4 hover:translate-x-1 transition-transform duration-300" />
                </a>
                <a 
                  href="/about" 
                  className="bg-white text-red-500 px-6 py-3 rounded-lg text-base font-semibold hover:bg-gradient-to-r hover:from-red-500 hover:to-orange-500 hover:text-white hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center justify-center border-2 border-red-500"
                  style={{
                    boxShadow: '0 4px 15px rgba(249, 115, 22, 0.3)'
                  }}
                >
                  Learn More
                </a>
              </div>
            </div>

            {/* Desktop Layout - Hidden on mobile */}
            <div className="hidden md:block">
              <h1 className="font-bold mb-6 relative">
                <span 
                  className="block text-white text-8xl md:text-9xl lg:text-[12rem] xl:text-[14rem]"
                  style={{
                    letterSpacing: '0.1em',
                    whiteSpace: 'nowrap',
                    width: 'fit-content',
                    marginTop: '-8cm'
                  }}
                >
                  {['S','U','P','P','O','R','T','I','N','G'].map((letter, index) => (
                    <span
                      key={index}
                      style={{
                        textShadow: `
                          3px 3px 0px rgba(0,0,0,0.8),
                          4px 4px 0px rgba(0,0,0,0.6),
                          5px 5px 0px rgba(0,0,0,0.4),
                          6px 6px 10px rgba(0,0,0,0.8)
                        `,
                        background: `linear-gradient(45deg, ${index % 2 === 0 ? '#f8f8f8' : '#e8e8e8'} 0%, ${index % 2 === 0 ? '#e8e8e8' : '#f8f8f8'} 100%)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.5))',
                        display: 'inline-block'
                      }}
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              </h1>
              
              {/* COMRADES text positioned above the paragraph */}
              <div style={{ 
                position: 'absolute', 
                right: '-160px', 
                top: 'calc(50% - 120px)', 
                zIndex: 9999,
                width: '85%',
                maxWidth: '600px',
                textAlign: 'right'
              }}>
                <span className="inline-block text-red-400 text-4xl md:text-6xl lg:text-[10rem] px-4 py-2"
                  style={{
                    textShadow: `
                      2px 2px 0px rgba(139,0,0,0.8),
                      3px 3px 0px rgba(139,0,0,0.6),
                      4px 4px 0px rgba(139,0,0,0.4),
                      5px 5px 8px rgba(0,0,0,0.8)
                    `,
                    letterSpacing: '0.1em',
                    background: 'rgba(220, 38, 38, 0.2)',
                    WebkitBackgroundClip: 'unset',
                    WebkitTextFillColor: '#ef4444',
                    backgroundClip: 'unset',
                    filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.5))',
                    borderRadius: '8px'
                  }}>
                  COMRADES
                </span>
              </div>
              
              {/* IN THEIR TIME OF NEED text positioned between COMRADES and Building */}
              <div style={{ 
                position: 'absolute', 
                right: '-340px', 
                top: 'calc(50% + 20px)', 
                zIndex: 9999,
                width: '85%',
                maxWidth: '600px',
                textAlign: 'right'
              }}>
                <span className="inline-block text-white text-4xl md:text-6xl lg:text-6xl mt-2 px-4 py-2"
                  style={{
                    textShadow: `
                      2px 2px 0px rgba(0,0,0,0.8),
                      3px 3px 0px rgba(0,0,0,0.6),
                      4px 4px 6px rgba(0,0,0,0.8)
                    `,
                    letterSpacing: '0.05em',
                    background: 'rgba(0, 0, 0, 0.4)',
                    WebkitBackgroundClip: 'unset',
                    WebkitTextFillColor: 'white',
                    backgroundClip: 'unset',
                    filter: 'drop-shadow(1px 1px 3px rgba(0,0,0,0.5))',
                    borderRadius: '8px',
                    marginTop: '-8px'
                  }}>
                  IN THEIR TIME OF NEED
                </span>
              </div>
              
              <p className="text-2xl text-gray-200 mb-8 max-w-3xl text-right" style={{ 
                position: 'absolute', 
                right: '-310px', 
                top: 'calc(50% + 180px)', 
                transform: 'translateY(-50%)',
                zIndex: 9999,
                width: '85%',
                maxWidth: '600px'
              }}>
                Building a community where solidarity isn&apos;t just a word, but a lived reality. 
                Together, we create networks of mutual aid and support that strengthen collective resilience among JKUAT comrades.
                Giving them an opportunity to continue with school without the risk of dropping out due to high cost of living .
              </p>
              
              {/* Buttons positioned below the paragraph */}
              <div className="flex flex-col sm:flex-row gap-4" style={{ 
                position: 'absolute', 
                right: '-300px', 
                top: 'calc(50% + 280px)', 
                zIndex: 9999,
                width: '35%',
                maxWidth: '400px'
              }}>
                <a 
                  href="/contact" 
                  className="text-white px-6 py-3 rounded-lg text-xl font-semibold hover:text-red-500 hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center gap-2 border-2 border-transparent hover:border-red-500"
                  style={{
                    background: 'linear-gradient(to right, rgb(239 68 68), rgb(249 115 22))',
                    boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(to right, rgb(239 68 68), rgb(249 115 22))';
                  }}
                >
                  Join the Movement
                  <ArrowRight className="h-5 w-5 hover:translate-x-1 transition-transform duration-300" />
                </a>
                <a 
                  href="/about" 
                  className="bg-white text-red-500 px-6 py-3 rounded-lg text-xl font-semibold hover:bg-gradient-to-r hover:from-red-500 hover:to-orange-500 hover:text-white hover:scale-105 hover:shadow-lg transition-all duration-300 flex items-center border-2 border-red-500"
                  style={{
                    boxShadow: '0 4px 15px rgba(249, 115, 22, 0.3)'
                  }}
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-20 bg-gray-100">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                Our Impact Areas
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              What exactly do we do? Comprehensive support programs designed to keep university comrades in school and thriving
            </p>
          </div>

          {/* Single Container with Table-like Layout */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              
              {/* Row 1 */}
              <div className="p-8 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 hover:shadow-lg hover:scale-105 transform transition-all duration-300 ease-in-out border-b md:border-b lg:border-b border-r-0 md:border-r lg:border-r border-gray-200 group cursor-pointer">
                <div className="text-red-600 mb-4 group-hover:scale-110 group-hover:text-slate-700 transition-all duration-300">
                  <GraduationCap className="h-12 w-12 mx-auto group-hover:animate-pulse" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-slate-700 transition-colors duration-300">Tuition & Fee Support</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Partial and emergency grants to prevent dropouts and ensure continued education</p>
              </div>
              
              <div className="p-8 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 hover:shadow-lg hover:scale-105 transform transition-all duration-300 ease-in-out border-b md:border-b lg:border-b border-r-0 lg:border-r border-gray-200 group cursor-pointer">
                <div className="text-red-600 mb-4 group-hover:scale-110 group-hover:text-slate-700 transition-all duration-300">
                  <HomeIcon className="h-12 w-12 mx-auto group-hover:animate-pulse" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-slate-700 transition-colors duration-300">Rent Support & Emergency Housing</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Short-term rent relief and referrals to safe, affordable housing for students in need</p>
              </div>
              
              <div className="p-8 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 hover:shadow-lg hover:scale-105 transform transition-all duration-300 ease-in-out border-b md:border-b lg:border-b border-gray-200 group cursor-pointer">
                <div className="text-red-600 mb-4 group-hover:scale-110 group-hover:text-slate-700 transition-all duration-300">
                  <Utensils className="h-12 w-12 mx-auto group-hover:animate-pulse" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-slate-700 transition-colors duration-300">Meals & Food Security</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Subsidized meal vouchers, weekly food packages, and campus canteen offering affordable nutritious meals</p>
              </div>
              
              {/* Row 2 */}
              <div className="p-8 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 hover:shadow-lg hover:scale-105 transform transition-all duration-300 ease-in-out border-r-0 md:border-r lg:border-r border-gray-200 group cursor-pointer">
                <div className="text-red-600 mb-4 group-hover:scale-110 group-hover:text-slate-700 transition-all duration-300">
                  <Laptop className="h-12 w-12 mx-auto group-hover:animate-pulse" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-slate-700 transition-colors duration-300">Digital Access</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Donated/refurbished laptops, smartphone lending program, and subsidized internet bundles for study</p>
              </div>
              
              <div className="p-8 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 hover:shadow-lg hover:scale-105 transform transition-all duration-300 ease-in-out border-r-0 lg:border-r border-gray-200 group cursor-pointer">
                <div className="text-red-600 mb-4 group-hover:scale-110 group-hover:text-slate-700 transition-all duration-300">
                  <Briefcase className="h-12 w-12 mx-auto group-hover:animate-pulse" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-slate-700 transition-colors duration-300">Work-Study Placements</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Paid on-campus roles in CSI farms, canteen, and services that give students income and skills</p>
              </div>
              
              <div className="p-8 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 hover:shadow-lg hover:scale-105 transform transition-all duration-300 ease-in-out group cursor-pointer">
                <div className="text-red-600 mb-4 group-hover:scale-110 group-hover:text-slate-700 transition-all duration-300">
                  <UserCheck className="h-12 w-12 mx-auto group-hover:animate-pulse" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-slate-700 transition-colors duration-300">Mentorship & Capacity Building</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Workshops on financial literacy, entrepreneurship, CV writing, internship placement and mental health support</p>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        className="py-20 relative"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("/stories_bg.jpg")',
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
                About CSI
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              A student-led nonprofit at JKUAT providing fee support, rent assistance, nutritious meals, and digital tools through sustainable campus enterprises and work-study opportunities.
            </p>
            <div className="inline-block bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-full font-semibold text-lg shadow-lg mt-6">
              &ldquo;No Comrade Left Behind&rdquo;
            </div>
          </div>

          {/* Mission & Vision Cards */}
          <div className="backdrop-blur-md bg-white/20 rounded-xl shadow-2xl border border-white/30 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              
              {/* Mission */}
              <div className="p-8 border-b md:border-b-0 md:border-r border-white/20 hover:bg-white/30 hover:backdrop-blur-lg hover:shadow-lg transform transition-all duration-500 ease-in-out group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="text-center mb-6 relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-4 group-hover:bg-white/30 transition-all duration-300 border border-white/30">
                    <HandHeart className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-gray-100 transition-colors duration-300">Mission</h3>
                </div>
                <p className="text-gray-200 leading-relaxed group-hover:text-white transition-colors duration-300 text-center relative z-10">
                  To empower JKUAT comrades through solidarity-driven financial relief, sustainable campus enterprises and mentorship so every student can complete their education with dignity.
                </p>
              </div>
              
              {/* Vision */}
              <div className="p-8 hover:bg-white/30 hover:backdrop-blur-lg hover:shadow-lg transform transition-all duration-500 ease-in-out group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="text-center mb-6 relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-4 group-hover:bg-white/30 transition-all duration-300 border border-white/30">
                    <Eye className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-gray-100 transition-colors duration-300">Vision</h3>
                </div>
                <p className="text-gray-200 leading-relaxed group-hover:text-white transition-colors duration-300 text-center relative z-10">
                  A thriving JKUAT community where students graduate without the burden of hunger, eviction or lack of digital access — equipped to lead Kenya&apos;s future.
                </p>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section 
        id="stories" 
        className="py-20 relative"
        style={{
          backgroundImage: 'url("/white.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                Success Stories
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories of transformation and hope from JKUAT comrades whose lives have been changed
            </p>
          </div>

          {/* Coming Soon Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl border border-white/50 p-12 text-center">
            <div className="bg-gradient-to-r from-red-500 to-orange-500 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center shadow-lg">
              <Star className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Inspiring Stories Coming Soon</h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              We&apos;re collecting powerful testimonials from comrades whose educational journeys have been transformed through CSI support. Check back soon to read their inspiring stories.
            </p>
            <a href="/contact" className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-300">
              Share Your Story
            </a>
          </div>
        </div>
      </section>

      {/* How to Get Help Section */}
      <section id="get-help" className="py-20 bg-white">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                Need Help?
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Getting support is simple. Follow these steps to access CSI assistance
            </p>
          </div>

          {/* Call to Action - How to Get Help */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
              
              <div className="p-8 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 hover:shadow-lg hover:scale-105 transform transition-all duration-300 ease-in-out border-b md:border-b lg:border-b border-r-0 md:border-r lg:border-r border-gray-200 group cursor-pointer">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold group-hover:scale-110 transition-transform duration-300">
                  1
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-slate-700 transition-colors duration-300">Apply</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Submit online application or visit CSI office</p>
              </div>
              
              <div className="p-8 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 hover:shadow-lg hover:scale-105 transform transition-all duration-300 ease-in-out border-b md:border-b lg:border-b border-r-0 lg:border-r border-gray-200 group cursor-pointer">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold group-hover:scale-110 transition-transform duration-300">
                  2
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-slate-700 transition-colors duration-300">Review</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Selection Committee screens your application</p>
              </div>
              
              <div className="p-8 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 hover:shadow-lg hover:scale-105 transform transition-all duration-300 ease-in-out border-b md:border-b lg:border-b border-r-0 md:border-r lg:border-r border-gray-200 group cursor-pointer">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold group-hover:scale-110 transition-transform duration-300">
                  3
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-slate-700 transition-colors duration-300">Receive</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Get approval, disbursement and ongoing monitoring</p>
              </div>
              
              <div className="p-8 flex flex-col items-center text-center hover:bg-gradient-to-br hover:from-slate-50 hover:to-slate-100 hover:shadow-lg hover:scale-105 transform transition-all duration-300 ease-in-out group cursor-pointer">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold group-hover:scale-110 transition-transform duration-300">
                  4
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-slate-700 transition-colors duration-300">Feedback</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Appeals process ensures transparency</p>
              </div>
              
            </div>
          </div>

          {/* Main Call to Action */}
          <div className="text-center mt-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl p-8 text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Support?</h3>
            <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Don&apos;t let financial challenges stop your education. Join thousands of JKUAT comrades who have received support through CSI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="bg-white text-red-500 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3">
                <ArrowRight className="h-6 w-6" />
                Apply Now
              </a>
              <a href="/contact" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-red-500 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3">
                <HandHeart className="h-6 w-6" />
                Visit Our Office
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
