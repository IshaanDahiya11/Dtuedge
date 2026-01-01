import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
const imgDtuCollegeLogo = `${import.meta.env.BASE_URL}assets/DTU%20Logo.png`;
import svgPaths from '../../imports/svg-7hdbyuus3b';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
    navigate('/portal');
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-[#f5f1ed] to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-6">
            {/* DTU College Logo */}
            <div className="h-16 w-16">
              <img 
                src={imgDtuCollegeLogo} 
                alt="DTU Logo" 
                className="h-full w-full object-contain"
              />
            </div>
            
            {/* DTU EDGE Logo */}
            <div className="h-14 w-14">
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
          </div>
          <h2 className="text-3xl text-[#800000] mb-2">Student Portal</h2>
          <p className="text-gray-600">Sign in to access your courses and track progress</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-gray-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#800000] focus:border-transparent bg-white"
                placeholder="student@dtu.ac.in"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#800000] focus:border-transparent bg-white"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#800000] text-white rounded-md hover:bg-[#a52a2a] transition-colors"
            >
              <LogIn className="h-5 w-5" />
              Sign In
            </button>
          </form>

          <div className="mt-6 p-4 bg-[#f5f1ed] rounded-md border border-[#800000]/20">
            <p className="text-sm text-gray-700">
              <strong className="text-[#800000]">Demo Credentials:</strong>
              <br />
              Use any email and password to login and explore the portal.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}