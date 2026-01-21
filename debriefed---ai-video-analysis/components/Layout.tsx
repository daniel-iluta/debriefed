
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Profile, UserPlan } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  session: any;
  profile: Profile | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, session, profile, onLogout }) => {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-gray-950 text-gray-100 selection:bg-indigo-500 selection:text-white">
      {/* Navigation */}
      <nav className={`sticky top-0 z-50 transition-all ${isLanding ? 'bg-transparent' : 'glass border-b border-gray-800'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center group-hover:bg-indigo-500 transition-colors">
                  <span className="font-bold text-white text-xl">D</span>
                </div>
                <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  Debriefed
                </span>
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {session && (
                <>
                  <Link to="/dashboard" className={`text-sm font-medium transition-colors ${location.pathname === '/dashboard' ? 'text-indigo-400' : 'text-gray-400 hover:text-white'}`}>
                    Dashboard
                  </Link>
                  <Link to="/pricing" className={`text-sm font-medium transition-colors ${location.pathname === '/pricing' ? 'text-indigo-400' : 'text-gray-400 hover:text-white'}`}>
                    Pricing
                  </Link>
                </>
              )}
            </div>

            <div className="flex items-center gap-4">
              {session ? (
                <div className="flex items-center gap-4">
                  {profile?.plan === UserPlan.PAID ? (
                    <span className="hidden sm:inline-block px-3 py-1 bg-amber-500/10 text-amber-500 text-xs font-bold rounded-full border border-amber-500/20">
                      PRO PLAN
                    </span>
                  ) : (
                    <Link to="/pricing" className="hidden sm:inline-block text-xs font-bold text-indigo-400 hover:text-indigo-300">
                      UPGRADE
                    </Link>
                  )}
                  <button 
                    onClick={onLogout}
                    className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
                  >
                    Logout
                  </button>
                  <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center overflow-hidden">
                    <img src={`https://picsum.photos/seed/${profile?.email}/100/100`} alt="Avatar" />
                  </div>
                </div>
              ) : (
                <Link 
                  to="/pricing"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-lg transition-all shadow-lg shadow-indigo-500/20"
                >
                  Get Started
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
                  <span className="font-bold text-white text-sm">D</span>
                </div>
                <span className="text-lg font-bold">Debriefed</span>
              </div>
              <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                Brutally honest AI analysis for short-form creators. Stop wondering why your videos fail. Start fixing them with precision.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/dashboard" className="hover:text-indigo-400">Analysis</Link></li>
                <li><Link to="/pricing" className="hover:text-indigo-400">Pricing</Link></li>
                <li><a href="#" className="hover:text-indigo-400">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Security</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-indigo-400">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-indigo-400">Terms of Service</a></li>
                <li><a href="#" className="hover:text-indigo-400">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-xs">
              © 2024 Debriefed Inc. All rights reserved.
            </p>
            <div className="flex gap-6">
              <span className="text-xs text-green-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                System Operational
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
