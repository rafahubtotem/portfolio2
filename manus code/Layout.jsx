import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Sidebar from '../Sidebar/Sidebar';

const Layout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isDesktopSidebarCollapsed, setIsDesktopSidebarCollapsed] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleDesktopSidebar = () => {
    setIsDesktopSidebarCollapsed(!isDesktopSidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={toggleMobileMenu}
          className="fixed top-4 left-4 z-50 p-3 bg-primary rounded-lg shadow-lg lg:hidden glow-effect"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Menu className="w-6 h-6 text-white" />
          )}
        </button>
      )}

      {/* Desktop Sidebar Toggle Button */}
      {!isMobile && (
        <button
          onClick={toggleDesktopSidebar}
          className="fixed top-4 left-4 z-50 p-3 bg-primary rounded-lg shadow-lg hidden lg:flex glow-effect transition-all duration-300"
          style={{
            left: isDesktopSidebarCollapsed ? '1rem' : '21rem'
          }}
          aria-label="Toggle sidebar"
        >
          {isDesktopSidebarCollapsed ? (
            <ChevronRight className="w-6 h-6 text-white" />
          ) : (
            <ChevronLeft className="w-6 h-6 text-white" />
          )}
        </button>
      )}

      {/* Sidebar */}
      <Sidebar 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)}
        isMobile={isMobile}
        isDesktopCollapsed={isDesktopSidebarCollapsed}
      />

      {/* Mobile Overlay */}
      {isMobile && isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className={`transition-all duration-300 ${
        isMobile 
          ? 'ml-0' 
          : isDesktopSidebarCollapsed 
            ? 'ml-0' 
            : 'ml-80'
      }`}>
        <div className="min-h-screen">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;

