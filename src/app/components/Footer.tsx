import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
// Use BASE_URL so paths work both locally and when deployed under a subpath
const imgDtuCollegeLogo = `${import.meta.env.BASE_URL}assets/DTU%20Logo.png`;
import svgPaths from '../../imports/svg-7hdbyuus3b';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 sm:gap-12 mb-12 sm:mb-16">
          {/* Logo and Description */}
          <div className="space-y-5 sm:space-y-6 md:col-span-5 sm:col-span-2">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-4">
              {/* DTU College Logo */}
              <div className="h-10 w-10 sm:h-12 sm:w-12 bg-white rounded-lg p-1.5 flex-shrink-0">
                <img 
                  src={imgDtuCollegeLogo} 
                  alt="DTU Logo" 
                  className="h-full w-full object-contain"
                />
              </div>
              
              {/* DTU EDGE Logo */}
              <div className="h-9 w-9 sm:h-10 sm:w-10 flex-shrink-0">
                <svg 
                  className="h-full w-full" 
                  viewBox="0 0 50 48" 
                  fill="none"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <path 
                    d={svgPaths.p306e5b80} 
                    stroke="#ffffff" 
                    strokeWidth="1.8" 
                    fill="none"
                  />
                </svg>
              </div>

              {/* DTU EDGE Text */}
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl text-white tracking-tight">DTU EDGE</span>
                <span className="text-xs text-gray-500">
                  Delhi Technological University
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-md text-gray-400">
              Bridging academics, industry, and innovation through structured learning programs 
              that prepare students for the challenges of tomorrow.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 sm:space-y-4 md:col-span-2">
            <h3 className="micro-label text-white mb-3 sm:mb-4 text-xs sm:text-sm">Quick Links</h3>
            <ul className="space-y-2.5 sm:space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors flex items-center">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-white transition-colors flex items-center">
                  Programs
                </Link>
              </li>
              <li>
                <Link to="/faculty" className="hover:text-white transition-colors flex items-center">
                  Faculty
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors flex items-center">
                  About EDGE
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors flex items-center">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="space-y-3 sm:space-y-4 md:col-span-2">
            <h3 className="micro-label text-white mb-3 sm:mb-4 text-xs sm:text-sm">Programs</h3>
            <ul className="space-y-2.5 sm:space-y-3 text-sm">
              <li>
                <Link to="/programs" className="hover:text-white transition-colors">
                  Programming
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-white transition-colors">
                  Professional Development
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Student Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-3 sm:space-y-4 md:col-span-3 sm:col-span-2">
            <h3 className="micro-label text-white mb-3 sm:mb-4 text-xs sm:text-sm">Contact</h3>
            <div className="text-sm space-y-3.5 sm:space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                <p className="text-gray-400 leading-relaxed">
                  Delhi Technological University<br />
                  Shahbad Daulatpur<br />
                  Delhi - 110042, India
                </p>
              </div>
              <a href="mailto:edge@dtu.ac.in" className="flex items-center gap-3 hover:text-white transition-colors active:text-white">
                <Mail className="h-5 w-5 text-gray-500 flex-shrink-0" />
                <span>edge@dtu.ac.in</span>
              </a>
              <a href="tel:+918882465181" className="flex items-center gap-3 hover:text-white transition-colors active:text-white">
                <Phone className="h-5 w-5 text-gray-500 flex-shrink-0" />
                <span>+91-8882465181</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-xs text-gray-600 tracking-wide">
            © 2025 Delhi Technological University. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-xs">
            <a href="#" className="hover:text-white transition-colors active:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors active:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors active:text-white">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}