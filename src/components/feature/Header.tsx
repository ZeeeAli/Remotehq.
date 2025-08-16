import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../base/Button';
import AuthModal from './AuthModal';
import UserProfile from './UserProfile';
import { useAuth } from '../../hooks/useAuth';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup'>('login');

  const { currentUser, logout, loading } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  const openAuthModal = (tab: 'login' | 'signup') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  if (loading) {
    return (
      <header
        style={{
          background: 'linear-gradient(135deg, #fbf3ea 0%, #eafdfb 100%)'
        }}
        className="text-gray-800 shadow-lg"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <i className="ri-briefcase-line text-[#399ffa] text-xl"></i>
                </div>
                <span
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'Pacifico, serif' }}
                >
                  <span className="text-[#399ffa]">Remote</span>
                  <span className="text-black">hq.</span>
                </span>
              </Link>
            </div>

            {/* Loading indicator */}
            <div className="flex items-center space-x-4">
              <div className="w-6 h-6 border-2 border-gray-800 border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      <header
        style={{
          background: 'linear-gradient(135deg, #fbf3ea 0%, #eafdfb 100%)'
        }}
        className="text-gray-800 shadow-lg"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <i className="ri-briefcase-line text-[#399ffa] text-xl"></i>
                </div>
                <span
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'Pacifico, serif' }}
                >
                  <span className="text-[#399ffa]">Remote</span>
                  <span className="text-black">hq.</span>
                </span>
              </Link>
            </div>

            {/* Center Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                to="/jobs"
                className="hover:text-[#399ffa] transition-colors duration-200 cursor-pointer"
              >
                Jobs
              </Link>
              <Link
                to="/companies"
                className="hover:text-[#399ffa] transition-colors duration-200 cursor-pointer"
              >
                Companies
              </Link>
              <Link
                to="/about"
                className="hover:text-[#399ffa] transition-colors duration-200 cursor-pointer"
              >
                About
              </Link>
            </nav>

            {/* Right Auth Buttons or User Profile */}
            <div className="hidden md:flex items-center space-x-4">
              {currentUser ? (
                <UserProfile user={currentUser} onLogout={handleLogout} />
              ) : (
                <>
                  {/* Transparent Login button with border */}
                  <Button
                    variant="outline"
                    className="bg-transparent border border-[#399ffa] text-[#399ffa] hover:bg-[#399ffa] hover:text-white shadow-none"
                    onClick={() => openAuthModal('login')}
                  >
                    Login
                  </Button>

                  {/* Blue Signup button */}
                  <Button
                    className="bg-[#399ffa] text-white hover:bg-[#2f7dc7]"
                    onClick={() => openAuthModal('signup')}
                  >
                    Signup
                  </Button>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden cursor-pointer"
            >
              <i
                className={`ri-${mobileMenuOpen ? 'close' : 'menu'}-line text-2xl`}
              ></i>
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-300">
              <nav className="flex flex-col space-y-3">
                <Link
                  to="/jobs"
                  className="hover:text-[#399ffa] transition-colors duration-200 cursor-pointer"
                >
                  Jobs
                </Link>
                <Link
                  to="/companies"
                  className="hover:text-[#399ffa] transition-colors duration-200 cursor-pointer"
                >
                  Companies
                </Link>
                <Link
                  to="/about"
                  className="hover:text-[#399ffa] transition-colors duration-200 cursor-pointer"
                >
                  About
                </Link>

                {currentUser ? (
                  <div className="pt-3 border-t border-gray-300">
                    <UserProfile user={currentUser} onLogout={handleLogout} />
                  </div>
                ) : (
                  <div className="flex flex-col space-y-2 pt-3">
                    <Button
                      variant="outline"
                      className="bg-transparent border border-[#399ffa] text-[#399ffa] hover:bg-[#399ffa] hover:text-white shadow-none"
                      onClick={() => openAuthModal('login')}
                    >
                      Login
                    </Button>
                    <Button
                      variant="secondary"
                      className="bg-[#399ffa] text-white hover:bg-[#2f7dc7]"
                      onClick={() => openAuthModal('signup')}
                    >
                      Signup
                    </Button>
                  </div>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        defaultTab={authModalTab}
      />
    </>
  );
}
