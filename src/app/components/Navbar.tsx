import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
const imgDtuCollegeLogo = `${import.meta.env.BASE_URL}assets/DTU%20Logo.png`;
import svgPaths from '../../imports/svg-7hdbyuus3b';

export function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.classList.remove('mobile-menu-open');
    }
    
    // Cleanup on unmount
    return () => {
      document.body.classList.remove('mobile-menu-open');
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Announcement Strip */}
      <div className="bg-gradient-to-r from-[#800000] to-[#a52a2a] text-white py-2.5 text-center overflow-hidden">
        <p className="text-sm tracking-wide px-4">Admissions for EDGE Programs - Now Open</p>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo Section */}
            <Link to="/" className="flex items-center gap-2 md:gap-3 group shrink-0" onClick={closeMobileMenu}>
              {/* DTU College Logo */}
              <div className="h-10 w-10 md:h-14 md:w-14 transition-transform group-hover:scale-105 shrink-0">
                <img 
                  src={imgDtuCollegeLogo} 
                  alt="DTU Logo" 
                  className="h-full w-full object-contain"
                />
              </div>
              
              {/* DTU EDGE Logo */}
              <div className="h-9 w-9 md:h-12 md:w-12 transition-transform group-hover:scale-105 shrink-0">
                <svg 
                  className="h-full w-full" 
                  viewBox="0 0 50 48" 
                  fill="none"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <path 
                    d={svgPaths.p306e5b80} 
                    stroke="#000000" 
                    strokeWidth="1.8" 
                    fill="none"
                  />
                </svg>
              </div>

              {/* DTU EDGE Text - Hidden on small mobile */}
              <div className="hidden sm:flex flex-col ml-2">
                <span className="text-lg md:text-xl tracking-tight text-[#800000] group-hover:text-[#a52a2a] transition-colors whitespace-nowrap">
                  DTU EDGE
                </span>
                <span className="text-xs text-gray-600 whitespace-nowrap">Delhi Technological University</span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className={`text-sm tracking-wide transition-colors relative py-2 whitespace-nowrap ${
                  isActive('/') 
                    ? 'text-[#800000]' 
                    : 'text-gray-600 hover:text-[#800000]'
                }`}
              >
                Home
                {isActive('/') && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#800000]"></span>
                )}
              </Link>
              <Link
                to="/about"
                className={`text-sm tracking-wide transition-colors relative py-2 whitespace-nowrap ${
                  isActive('/about') 
                    ? 'text-[#800000]' 
                    : 'text-gray-600 hover:text-[#800000]'
                }`}
              >
                About EDGE
                {isActive('/about') && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#800000]"></span>
                )}
              </Link>
              <Link
                to="/programs"
                className={`text-sm tracking-wide transition-colors relative py-2 whitespace-nowrap ${
                  isActive('/programs') 
                    ? 'text-[#800000]' 
                    : 'text-gray-600 hover:text-[#800000]'
                }`}
              >
                Programs
                {isActive('/programs') && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#800000]"></span>
                )}
              </Link>
              <Link
                to="/faculty"
                className={`text-sm tracking-wide transition-colors relative py-2 whitespace-nowrap ${
                  isActive('/faculty') 
                    ? 'text-[#800000]' 
                    : 'text-gray-600 hover:text-[#800000]'
                }`}
              >
                Faculty
                {isActive('/faculty') && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#800000]"></span>
                )}
              </Link>
              <Link
                to="/contact"
                className={`text-sm tracking-wide transition-colors relative py-2 whitespace-nowrap ${
                  isActive('/contact') 
                    ? 'text-[#800000]' 
                    : 'text-gray-600 hover:text-[#800000]'
                }`}
              >
                Contact
                {isActive('/contact') && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#800000]"></span>
                )}
              </Link>
            </div>

            {/* Right Side - CTA + Mobile Menu Button */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Desktop CTA Buttons */}
              {user ? (
                <div className="hidden md:flex items-center gap-3">
                  <Link
                    to="/portal"
                    className="px-6 py-2.5 text-sm tracking-wide bg-[#800000] text-white rounded-lg hover:bg-[#a52a2a] transition-all duration-300 hover:shadow-md whitespace-nowrap"
                  >
                    Portal
                  </Link>
                  <button
                    onClick={logout}
                    className="px-6 py-2.5 text-sm tracking-wide border border-gray-200 text-gray-700 rounded-lg hover:border-[#800000] hover:text-[#800000] transition-all duration-300 whitespace-nowrap"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden md:inline-flex px-6 py-2.5 text-sm tracking-wide bg-[#800000] text-white rounded-lg hover:bg-[#a52a2a] transition-all duration-300 hover:shadow-md whitespace-nowrap"
                >
                  Apply Now
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2.5 text-gray-700 hover:text-[#800000] transition-colors touch-manipulation"
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - Full Screen Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          {/* Full Screen Menu Panel - Solid Background */}
          <div className="absolute inset-0 bg-white">
            {/* Menu Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 shrink-0">
                  <img 
                    src={imgDtuCollegeLogo} 
                    alt="DTU Logo" 
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="h-9 w-9 shrink-0">
                  <svg 
                    className="h-full w-full" 
                    viewBox="0 0 50 48" 
                    fill="none"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <path 
                      d={svgPaths.p306e5b80} 
                      stroke="#000000" 
                      strokeWidth="1.8" 
                      fill="none"
                    />
                  </svg>
                </div>
                <span className="text-lg tracking-tight text-[#800000]">DTU EDGE</span>
              </div>
              <button
                onClick={closeMobileMenu}
                className="p-2.5 text-gray-700 hover:text-[#800000] transition-colors touch-manipulation"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Menu Content - Scrollable */}
            <div className="overflow-y-auto h-[calc(100vh-72px)]">
              {/* Navigation Links */}
              <nav className="px-4 py-6">
                <div className="space-y-1">
                  <Link
                    to="/"
                    onClick={closeMobileMenu}
                    className={`block px-5 py-4 rounded-lg text-base transition-colors touch-manipulation ${
                      isActive('/') 
                        ? 'bg-[#800000]/5 text-[#800000]' 
                        : 'text-gray-700 active:bg-gray-50'
                    }`}
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    onClick={closeMobileMenu}
                    className={`block px-5 py-4 rounded-lg text-base transition-colors touch-manipulation ${
                      isActive('/about') 
                        ? 'bg-[#800000]/5 text-[#800000]' 
                        : 'text-gray-700 active:bg-gray-50'
                    }`}
                  >
                    About EDGE
                  </Link>
                  <Link
                    to="/programs"
                    onClick={closeMobileMenu}
                    className={`block px-5 py-4 rounded-lg text-base transition-colors touch-manipulation ${
                      isActive('/programs') 
                        ? 'bg-[#800000]/5 text-[#800000]' 
                        : 'text-gray-700 active:bg-gray-50'
                    }`}
                  >
                    Programs
                  </Link>
                  <Link
                    to="/faculty"
                    onClick={closeMobileMenu}
                    className={`block px-5 py-4 rounded-lg text-base transition-colors touch-manipulation ${
                      isActive('/faculty') 
                        ? 'bg-[#800000]/5 text-[#800000]' 
                        : 'text-gray-700 active:bg-gray-50'
                    }`}
                  >
                    Faculty
                  </Link>
                  <Link
                    to="/contact"
                    onClick={closeMobileMenu}
                    className={`block px-5 py-4 rounded-lg text-base transition-colors touch-manipulation ${
                      isActive('/contact') 
                        ? 'bg-[#800000]/5 text-[#800000]' 
                        : 'text-gray-700 active:bg-gray-50'
                    }`}
                  >
                    Contact
                  </Link>

                  {user && (
                    <>
                      <div className="border-t border-gray-100 my-4"></div>
                      <Link
                        to="/portal"
                        onClick={closeMobileMenu}
                        className="block px-5 py-4 rounded-lg text-base text-gray-700 active:bg-gray-50 transition-colors touch-manipulation"
                      >
                        Student Portal
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          closeMobileMenu();
                        }}
                        className="w-full text-left px-5 py-4 rounded-lg text-base text-gray-700 active:bg-gray-50 transition-colors touch-manipulation"
                      >
                        Logout
                      </button>
                    </>
                  )}
                </div>
              </nav>

              {/* Apply Now CTA - Fixed at Bottom */}
              {!user && (
                <div className="px-4 pb-6">
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="block w-full px-6 py-4 text-center text-base tracking-wide bg-[#800000] text-white rounded-lg active:bg-[#a52a2a] transition-all duration-300 touch-manipulation"
                  >
                    Apply Now
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}