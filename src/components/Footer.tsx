import { Heart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 md:py-12">
      <div className="px-4 sm:px-6 md:px-10 lg:px-40">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <Image
                  src="/csi_logo.png"
                  alt="CSI Logo"
                  width={48}
                  height={48}
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">CSI</h3>
                <p className="text-gray-400 text-sm sm:text-base">Comrade Support Initiative</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4 text-sm sm:text-base leading-relaxed">
              Building solidarity through mutual aid and community support. 
              Together we are stronger.
            </p>
          </div>
          
          <div className="mt-6 sm:mt-0">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
              <li><Link href="/about" className="hover:text-white transition-colors block py-1">About</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors block py-1">Services</Link></li>
              <li><Link href="/success-stories" className="hover:text-white transition-colors block py-1">Success Stories</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors block py-1">Contact</Link></li>
            </ul>
          </div>
          
          <div className="mt-6 lg:mt-0">
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
              <li><a href="#" className="hover:text-white transition-colors block py-1">Community Forum</a></li>
              <li><a href="#" className="hover:text-white transition-colors block py-1">Local Chapters</a></li>
              <li><a href="#" className="hover:text-white transition-colors block py-1">Newsletter</a></li>
              <li><a href="#" className="hover:text-white transition-colors block py-1">Emergency Support</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-6 md:mt-8 pt-6 md:pt-8 text-center text-gray-400">
          <p className="text-xs sm:text-sm">&copy; 2025 Comrade Support Initiative. Building solidarity through mutual aid.</p>
        </div>
      </div>
    </footer>
  );
}
