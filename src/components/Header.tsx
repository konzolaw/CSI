'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 sticky top-0 z-50 border-b border-slate-700">
      <div className="px-4 sm:px-6 md:px-10 lg:px-40">
        <div className="flex justify-between items-center py-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2 sm:space-x-3"
          >
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group">
              <div className="relative">
                <Image
                  src="/csi_logo.png"
                  alt="CSI Logo"
                  width={52}
                  height={52}
                  className="w-10 h-10 sm:w-14 sm:h-14 object-contain transition-transform duration-200 group-hover:scale-110"
                />
              </div>
              <div>
                <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                  CSI
                </h1>
                <p className="text-xs sm:text-sm text-slate-300">Comrade Support Initiative</p>
              </div>
            </Link>
          </motion.div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link 
              href="/" 
              className={`transition-all duration-300 px-3 py-2 rounded-lg hover:scale-105 hover:shadow-lg transform ${
                pathname === '/' 
                  ? 'text-red-400 font-semibold bg-slate-800 shadow-inner' 
                  : 'text-slate-200 hover:text-red-400 hover:bg-slate-800/50'
              }`}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className={`transition-all duration-300 px-3 py-2 rounded-lg hover:scale-105 hover:shadow-lg transform ${
                pathname === '/about' 
                  ? 'text-red-400 font-semibold bg-slate-800 shadow-inner' 
                  : 'text-slate-200 hover:text-red-400 hover:bg-slate-800/50'
              }`}
            >
              About
            </Link>
            <Link 
              href="/services" 
              className={`transition-all duration-300 px-3 py-2 rounded-lg hover:scale-105 hover:shadow-lg transform ${
                pathname === '/services' 
                  ? 'text-red-400 font-semibold bg-slate-800 shadow-inner' 
                  : 'text-slate-200 hover:text-red-400 hover:bg-slate-800/50'
              }`}
            >
              Services
            </Link>
            <Link 
              href="/success-stories" 
              className={`transition-all duration-300 px-3 py-2 rounded-lg hover:scale-105 hover:shadow-lg transform ${
                pathname === '/success-stories' 
                  ? 'text-red-400 font-semibold bg-slate-800 shadow-inner' 
                  : 'text-slate-200 hover:text-red-400 hover:bg-slate-800/50'
              }`}
            >
              Stories
            </Link>
            <Link 
              href="/contact" 
              className={`transition-all duration-300 px-3 py-2 rounded-lg hover:scale-105 hover:shadow-lg transform ${
                pathname === '/contact' 
                  ? 'text-red-400 font-semibold bg-slate-800 shadow-inner' 
                  : 'text-slate-200 hover:text-red-400 hover:bg-slate-800/50'
              }`}
            >
              Contact
            </Link>
            <div className="ml-4">
              <Link 
                href="/donate"
                className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 inline-block"
              >
                Get Involved
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-slate-200 hover:text-red-400 transition-colors p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-slate-800 rounded-lg mt-2 py-4 px-4 space-y-2"
          >
            <Link 
              href="/" 
              className={`block transition-all duration-300 px-3 py-3 rounded-lg hover:scale-105 hover:shadow-lg transform ${
                pathname === '/' 
                  ? 'text-red-400 font-semibold bg-slate-700' 
                  : 'text-slate-200 hover:text-red-400 hover:bg-slate-700/50'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className={`block transition-all duration-300 px-3 py-3 rounded-lg hover:scale-105 hover:shadow-lg transform ${
                pathname === '/about' 
                  ? 'text-red-400 font-semibold bg-slate-700' 
                  : 'text-slate-200 hover:text-red-400 hover:bg-slate-700/50'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              href="/services" 
              className={`block transition-all duration-300 px-3 py-3 rounded-lg hover:scale-105 hover:shadow-lg transform ${
                pathname === '/services' 
                  ? 'text-red-400 font-semibold bg-slate-700' 
                  : 'text-slate-200 hover:text-red-400 hover:bg-slate-700/50'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link 
              href="/success-stories" 
              className={`block transition-all duration-300 px-3 py-3 rounded-lg hover:scale-105 hover:shadow-lg transform ${
                pathname === '/success-stories' 
                  ? 'text-red-400 font-semibold bg-slate-700' 
                  : 'text-slate-200 hover:text-red-400 hover:bg-slate-700/50'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Success Stories
            </Link>
            <Link 
              href="/contact" 
              className={`block transition-all duration-300 px-3 py-3 rounded-lg hover:scale-105 hover:shadow-lg transform ${
                pathname === '/contact' 
                  ? 'text-red-400 font-semibold bg-slate-700' 
                  : 'text-slate-200 hover:text-red-400 hover:bg-slate-700/50'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <div className="pt-2">
              <Link 
                href="/donate"
                className="block w-full bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:scale-105 transform text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Involved
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
}
