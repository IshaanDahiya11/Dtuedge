import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, TrendingUp, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
const imgDtuCollegeLogo = `${import.meta.env.BASE_URL}assets/DTU%20Logo.png`;
import svgPaths from '../../imports/svg-7hdbyuus3b';
import { PageTransition } from './PageTransition';

export function PortalLayout() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Portal Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-md"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

            <Link to="/portal" className="flex items-center gap-2 lg:gap-3">
              {/* DTU College Logo */}
              <div className="h-10 w-10 lg:h-12 lg:w-12">
                <img 
                  src={imgDtuCollegeLogo} 
                  alt="DTU Logo" 
                  className="h-full w-full object-contain"
                />
              </div>
              
              {/* DTU EDGE Logo */}
              <div className="h-8 w-8 lg:h-10 lg:w-10">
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

              {/* Text */}
              <div className="flex flex-col">
                <span className="text-base lg:text-xl text-[#800000] tracking-tight">Student Portal</span>
                <span className="text-xs text-gray-600 hidden sm:block">DTU EDGE</span>
              </div>
            </Link>

            <div className="flex items-center gap-2 lg:gap-6">
              <div className="text-right hidden sm:block">
                <p className="text-sm text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-600">{user?.email}</p>
              </div>
              <button
                onClick={logout}
                className="px-3 py-2 lg:px-4 text-xs lg:text-sm text-[#800000] hover:bg-[#f5f1ed] rounded-md transition-colors flex items-center gap-2"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Mobile Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={closeMobileMenu}
          />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-72 bg-[#f5f1ed] border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          lg:transform-none
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          {/* Mobile Close Button */}
          <div className="lg:hidden flex justify-end p-4">
            <button
              onClick={closeMobileMenu}
              className="p-2 text-gray-700 hover:bg-white rounded-md"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="p-6 space-y-2">
            <Link
              to="/portal"
              onClick={closeMobileMenu}
              className={`flex items-center gap-3 px-6 py-3 rounded-md transition-all ${
                isActive('/portal')
                  ? 'bg-[#800000] text-white shadow-md'
                  : 'text-gray-700 hover:bg-white hover:text-[#800000]'
              }`}
            >
              <LayoutDashboard className="h-5 w-5" />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/portal/progress"
              onClick={closeMobileMenu}
              className={`flex items-center gap-3 px-6 py-3 rounded-md transition-all ${
                isActive('/portal/progress')
                  ? 'bg-[#800000] text-white shadow-md'
                  : 'text-gray-700 hover:bg-white hover:text-[#800000]'
              }`}
            >
              <BookOpen className="h-5 w-5" />
              <span>My Courses</span>
            </Link>

            <Link
              to="/portal/courses"
              onClick={closeMobileMenu}
              className={`flex items-center gap-3 px-6 py-3 rounded-md transition-all ${
                isActive('/portal/courses')
                  ? 'bg-[#800000] text-white shadow-md'
                  : 'text-gray-700 hover:bg-white hover:text-[#800000]'
              }`}
            >
              <TrendingUp className="h-5 w-5" />
              <span>All Courses</span>
            </Link>

            <div className="pt-6 mt-6 border-t border-gray-300">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-white hover:text-[#800000] rounded-md transition-all"
              >
                <span>← Back to Main Site</span>
              </Link>
            </div>
          </nav>

          {/* Sidebar Footer */}
          <div className="absolute bottom-0 left-0 right-0 w-72 p-6 bg-white border-t border-gray-200">
            <div className="text-xs text-gray-600">
              <p className="mb-1">Need help?</p>
              <Link 
                to="/contact" 
                onClick={closeMobileMenu}
                className="text-[#800000] hover:underline"
              >
                Contact Support →
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
      </div>
    </div>
  );
}