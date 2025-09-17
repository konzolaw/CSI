'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Compass, HandHeart, Users, Shield, ArrowRight, GraduationCap, Building } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white overflow-x-hidden">
      <Header />

      {/* Hero Section with Background */}
      <section 
        className="py-20 relative"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/stories_bg.jpg")',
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
                About <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">CSI</span>
              </h1>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
              Our story is one of solidarity, mutual aid, and unwavering commitment to ensuring no JKUAT comrade faces educational challenges alone.
            </p>
            <div className="inline-block bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-full font-semibold text-lg shadow-lg mt-6">
              &ldquo;No Comrade Left Behind&rdquo;
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values with Glass Effect */}
      <section className="py-20 bg-white">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                Our Foundation
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-8 bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl hover:scale-105 transform transition-all duration-500 ease-in-out group cursor-pointer text-center"
            >
              <div className="bg-gradient-to-r from-red-500 to-orange-500 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-red-600 transition-colors duration-300">Our Mission</h3>
              <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                To empower JKUAT comrades through solidarity-driven financial relief, sustainable campus enterprises and mentorship so every student can complete their education with dignity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl hover:scale-105 transform transition-all duration-500 ease-in-out group cursor-pointer text-center"
            >
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Eye className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">Our Vision</h3>
              <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                A thriving JKUAT community where students graduate without the burden of hunger, eviction or lack of digital access — equipped to lead Kenya&apos;s future.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-8 bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl hover:scale-105 transform transition-all duration-500 ease-in-out group cursor-pointer text-center"
            >
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Compass className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">Our Values</h3>
              <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                Solidarity, transparency, student empowerment, and sustainable community building. We believe in collective care and direct action for educational equity.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story with Grey Background */}
      <section className="py-20 bg-gray-100">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                Our Story
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl border border-gray-200 p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">From Vision to Reality</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  The Comrade Support Initiative was born from the recognition that financial barriers shouldn&apos;t prevent any JKUAT student from achieving their academic dreams. Founded by students who experienced these challenges firsthand.
                </p>
                <p>
                  What started as informal peer support among a small group of concerned students has evolved into a structured initiative with clear goals and sustainable plans for growth.
                </p>
                <p>
                  Today, CSI operates on the principle that students supporting students creates the strongest foundation for educational success and community resilience at JKUAT.
                </p>
              </div>
              <div className="mt-6">
                <a href="/contact" className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-red-600 hover:to-orange-600 hover:scale-105 transition-all duration-300">
                  Join Our Mission
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-3">
                  <div className="bg-gradient-to-r from-red-500 to-orange-500 p-2 rounded-lg">
                    <GraduationCap className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">Founded</h4>
                </div>
                <p className="text-gray-600">2024 - Born from student solidarity at JKUAT</p>
              </div>
              <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-3">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-2 rounded-lg">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">Current Reach</h4>
                </div>
                <p className="text-gray-600">Planning to support 50 comrades in Year 1</p>
              </div>
              <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-3">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg">
                    <HandHeart className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">Support Focus</h4>
                </div>
                <p className="text-gray-600">Emergency fees, meals, housing & work-study programs</p>
              </div>
              <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-4 mb-3">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">Vision Goal</h4>
                </div>
                <p className="text-gray-600">Support 5,000-10,000 students by Year 5</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Principles - Combined with Story Section */}
      <section className="py-20 bg-gray-100">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                Our Core Principles
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The values that guide every action we take and every decision we make
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Needs-Based Selection",
                description: "We prioritize the most vulnerable students, ensuring our support reaches those who need it most through fair and transparent assessment processes.",
                gradient: "from-red-500 to-orange-500"
              },
              {
                title: "Participatory Governance",
                description: "Students participate directly in decision-making processes. Every voice matters in shaping how CSI operates and allocates resources.",
                gradient: "from-blue-500 to-indigo-500"
              },
              {
                title: "Financial Controls",
                description: "Strict segregation of duties ensures accountability. Multiple approvals required for fund disbursement with clear audit trails for every transaction.",
                gradient: "from-green-500 to-emerald-500"
              },
              {
                title: "Open Reporting",
                description: "Complete transparency through monthly updates and annual impact reports published on our website for full community accountability.",
                gradient: "from-purple-500 to-pink-500"
              },
              {
                title: "Data Protection",
                description: "Personal information is stored securely and shared only with explicit consent. We respect student privacy while providing effective support.",
                gradient: "from-yellow-500 to-orange-500"
              },
              {
                title: "No Politics Policy",
                description: "CSI is non-partisan and serves students from all backgrounds. We focus solely on student welfare regardless of political affiliation or beliefs.",
                gradient: "from-teal-500 to-cyan-500"
              }
            ].map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl hover:scale-105 transform transition-all duration-500 ease-in-out group overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${principle.gradient}`}></div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-red-600 transition-colors duration-300">{principle.title}</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our History & Timeline */}
      <section 
        className="py-20 relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/stories_bg.jpg')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-800/70 to-gray-900/80"></div>
        <div className="relative px-4 sm:px-6 md:px-10 lg:px-40">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-white px-4">
                Our 5-Year Vision
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Building CSI into a sustainable welfare & empowerment hub at JKUAT that reaches thousands and serves as a national model for student support
            </p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-red-500 to-orange-500 h-full"></div>
            
            {[
              {
                year: "Year 1",
                title: "Foundation & Registration",
                description: "Formal registration as student organization, pilot programs supporting 50 comrades, launch campus farm and work-study opportunities to create sustainable income streams.",
                side: "left",
                milestone: "Foundation"
              },
              {
                year: "Year 2",
                title: "Scaling Operations",
                description: "Expand to support 250 comrades, open campus canteen & printing services, establish first corporate partnership to diversify funding sources.",
                side: "right",
                milestone: "Growth"
              },
              {
                year: "Year 3",
                title: "Financial Sustainability",
                description: "Campus enterprises generate 25-40% of running costs, launch laptop refurbishment program, establish robust revenue streams for long-term stability.",
                side: "left",
                milestone: "Sustainability"
              },
              {
                year: "Year 4",
                title: "Innovation & Expansion",
                description: "Build greenhouse/hydroponics demonstration unit, implement formal M&E dashboards, establish alumni giving circle for ongoing support.",
                side: "right",
                milestone: "Innovation"
              },
              {
                year: "Year 5",
                title: "National Model",
                description: "Support 5,000-10,000 students annually through direct & indirect programs, launch CSI Endowment Fund for perpetual bursaries, become national model for student welfare.",
                side: "left",
                milestone: "Legacy"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: item.side === 'left' ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`relative flex items-center mb-12 ${
                  item.side === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className={`lg:w-1/2 ${item.side === 'left' ? 'lg:pr-16' : 'lg:pl-16'}`}>
                  <div className="bg-white/90 backdrop-blur-sm p-8 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-500 ease-in-out group border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-red-600 font-bold text-xl">{item.year}</div>
                      <span className="text-xs px-3 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-full font-medium">
                        {item.milestone}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-red-600 transition-colors duration-300">{item.title}</h3>
                    <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300 text-base leading-relaxed">{item.description}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-red-600 to-orange-600 rounded-full border-4 border-white shadow-lg"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-white">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                Our Partners
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Who we work with and the benefits of partnership with CSI
            </p>
          </motion.div>

          {/* Partnership Categories */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "University Partners",
                description: "JKUAT departments, student union & admin — host land, mentorship, logistics.",
                icon: GraduationCap,
                gradient: "from-red-500 to-orange-500"
              },
              {
                title: "Government & County",
                description: "Bursary coordination, policy support, potential funding.",
                icon: Building,
                gradient: "from-blue-500 to-indigo-500"
              },
              {
                title: "NGOs & Foundations",
                description: "Funding, technical support, grants.",
                icon: HandHeart,
                gradient: "from-green-500 to-emerald-500"
              },
              {
                title: "Corporate Partners",
                description: "Equipment donations, CSR funding, in-kind services.",
                icon: Building,
                gradient: "from-purple-500 to-pink-500"
              },
              {
                title: "Alumni & Community",
                description: "Mentorship, donations, internships.",
                icon: Users,
                gradient: "from-yellow-500 to-orange-500"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl hover:scale-105 transform transition-all duration-500 ease-in-out group overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${item.gradient} p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-red-600 transition-colors duration-300">{item.title}</h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{item.description}</p>
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${item.gradient} opacity-10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500`}></div>
              </motion.div>
            ))}
          </div>



          {/* How to Become a Partner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center bg-white/90 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-gray-200"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">How to Become a Partner</h3>
            <p className="text-gray-600 mb-6">
              Contact <span className="font-semibold text-red-600">partnerships@csikenya.org</span> — CSI offers tailored partnership packages and MOUs.
            </p>
            <Link href="/contact">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-red-600 hover:to-orange-600 hover:shadow-xl transition-all duration-300"
              >
                Contact Us for Partnership
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Core Values & Impact Philosophy - Bible Style Format */}
      <section 
        className="py-20 relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/white.jpg')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/95 via-white/90 to-gray-100/95"></div>
        <div className="relative px-4 sm:px-6 md:px-10 lg:px-40">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                Our Operating Framework
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive guidelines for transparency, accountability, and sustainable operations
            </p>
          </motion.div>

          {/* Bible-style Two Column Layout */}
          <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              
              {/* Left Column */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                {/* Chapter 1: Transparency & Accountability */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-red-600 border-b border-red-200 pb-2">
                    1. Transparency & Accountability
                  </h3>
                  
                  <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                    <p>
                      <span className="font-semibold text-red-600">1:1</span> Financial controls shall require two signatories for all payments, with receipts maintained for every disbursement made to beneficiaries.
                    </p>
                    <p>
                      <span className="font-semibold text-red-600">1:2</span> Reporting cadence includes monthly donor updates, quarterly financial snapshots, and annual audited reports for full transparency.
                    </p>
                    <p>
                      <span className="font-semibold text-red-600">1:3</span> Public dashboards display the number of students helped, funds raised, and enterprise revenue in real-time.
                    </p>
                    <p>
                      <span className="font-semibold text-red-600">1:4</span> Beneficiary verification through proper documentation, on-site visits, and maintained case files for each student.
                    </p>
                    <p>
                      <span className="font-semibold text-red-600">1:5</span> Grievance and feedback mechanisms via email and forms, with all complaints investigated within 14 days.
                    </p>
                  </div>
                </div>

                {/* Chapter 3: Sustainability & Revenue Model */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-green-600 border-b border-green-200 pb-2">
                    3. Sustainability & Revenue Model
                  </h3>
                  
                  <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                    <p>
                      <span className="font-semibold text-green-600">3:1</span> Campus agriculture strategy employs small plots, greenhouse units, poultry, dairy goats, and hydroponics demonstrations.
                    </p>
                    <p>
                      <span className="font-semibold text-green-600">3:2</span> Agricultural outputs provide vegetables for the canteen, with surplus sold to campus and local markets.
                    </p>
                    <p>
                      <span className="font-semibold text-green-600">3:3</span> Income distribution: 70% reinvested into farm and CSI operations; 30% reserved for bursaries and emergency fund.
                    </p>
                    <p>
                      <span className="font-semibold text-green-600">3:4</span> Work-study model allows students to earn stipends or meal credits for assigned hours, reducing direct cash payouts while building skills.
                    </p>
                    <p>
                      <span className="font-semibold text-green-600">3:5</span> Additional income streams include CSI canteen profits, printing services, refurbished electronics hub, annual fundraising events, and corporate CSR partnerships.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Right Column */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                {/* Chapter 2: Monitoring & Evaluation */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-blue-600 border-b border-blue-200 pb-2">
                    2. Monitoring & Evaluation
                  </h3>
                  
                  <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                    <p>
                      <span className="font-semibold text-blue-600">2:1</span> Key performance indicators shall track the number of students supported across all programs and services.
                    </p>
                    <p>
                      <span className="font-semibold text-blue-600">2:2</span> Meals served per comrade measured to ensure adequate nutrition support for beneficiaries.
                    </p>
                    <p>
                      <span className="font-semibold text-blue-600">2:3</span> Income generated by campus enterprises monitored to assess sustainability and growth potential.
                    </p>
                    <p>
                      <span className="font-semibold text-blue-600">2:4</span> Donor retention rates and average donation size tracked to optimize fundraising strategies.
                    </p>
                    <p>
                      <span className="font-semibold text-blue-600">2:5</span> Beneficiary satisfaction scores collected through regular surveys and feedback sessions.
                    </p>
                  </div>
                </div>

                {/* Chapter 4: Risk Management & Contingency Planning */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-purple-600 border-b border-purple-200 pb-2">
                    4. Risk Management & Contingency Planning
                  </h3>
                  
                  <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                    <p>
                      <span className="font-semibold text-purple-600">4:1</span> Funding shortfall risks mitigated through donor diversification and building reserve funds for emergency situations.
                    </p>
                    <p>
                      <span className="font-semibold text-purple-600">4:2</span> Crop failure and climate risks addressed through greenhouse infrastructure and controlled environment agriculture.
                    </p>
                    <p>
                      <span className="font-semibold text-purple-600">4:3</span> Reputational risk managed by publishing regular reports and maintaining clear selection criteria for all programs.
                    </p>
                    <p>
                      <span className="font-semibold text-purple-600">4:4</span> Political pressure countered by enforcing strict non-partisanship policies and documented partnership agreements.
                    </p>
                    <p>
                      <span className="font-semibold text-purple-600">4:5</span> Operational risks minimized through trained staff and backup personnel for all critical organizational roles.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Footer Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-12 pt-8 border-t border-gray-200 text-center"
            >
              <p className="text-lg font-semibold text-gray-900 italic">
                &ldquo;Through wisdom and diligence, we build sustainable foundations for student success.&rdquo;
              </p>
              <p className="text-sm text-gray-600 mt-2">— CSI Operational Principles</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact & Achievements */}
      <section className="py-20 bg-white">
        <div className="px-4 sm:px-6 md:px-10 lg:px-40">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center mb-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400 to-orange-400 mr-6 max-w-[120px]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 px-4">
                Our Impact at JKUAT
              </h2>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-400 to-orange-400 ml-6 max-w-[120px]"></div>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Measurable change happens when the JKUAT community comes together
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              { 
                number: "50", 
                label: "Target Students (Year 1)", 
                description: "Initial pilot program goal", 
                gradient: "from-red-500 to-orange-500"
              },
              { 
                number: "8", 
                label: "JKUAT Schools", 
                description: "Departments we plan to reach", 
                gradient: "from-blue-500 to-indigo-500"
              },
              { 
                number: "20+", 
                label: "Founding Members", 
                description: "Student leaders and supporters", 
                gradient: "from-green-500 to-emerald-500"
              },
              { 
                number: "5-10K", 
                label: "Long-term Vision", 
                description: "Students to support by Year 5", 
                gradient: "from-purple-500 to-pink-500"
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl hover:scale-105 transform transition-all duration-500 ease-in-out group"
              >
                <div className={`text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300`}>
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-red-600 transition-colors duration-300">{stat.label}</div>
                <div className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">{stat.description}</div>
              </motion.div>
            ))}
          </div>


        </div>
      </section>

      {/* Call to Action */}
      <section 
        className="py-20 relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/stories_bg.jpg')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/90 via-red-700/80 to-orange-600/90"></div>
        <div className="relative px-4 sm:px-6 md:px-10 lg:px-40">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Be Part of the Solution
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Whether you need support or want to help fellow comrades, there&apos;s a place for you 
              in the Comrade Support Initiative. Together, we make JKUAT stronger.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-red-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  Request Support
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-red-600 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  Join as Volunteer
                </motion.button>
              </Link>
            </div>
            <div className="mt-8 text-center">
              <p className="text-sm opacity-90">
                Contact us at <span className="font-semibold">support@csi-jkuat.org</span> or visit our office .
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
