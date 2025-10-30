import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BookOpen, Search, Heart, Info, Menu, X } from 'lucide-react';

/**
 * Modern navigation bar component - completely redesigned
 * Features: glassmorphism design, smooth animations, mobile-first approach
 * Enhanced hover effects with gradient accents and modern typography
 */
const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Navigation items with enhanced styling
  const navigationItems = [
    { name: 'Home', href: '/', icon: BookOpen },
    { name: 'Search', href: '/search', icon: Search },
    { name: 'Favorites', href: '/favorites', icon: Heart },
    { name: 'About', href: '/about', icon: Info },
  ];

  // Check if current route is active
  const isActive = (href: string) => location.pathname === href;

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Enhanced Logo Section */}
          <div className="flex items-center space-x-3">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-hero rounded-2xl blur-lg opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-hero p-3 rounded-2xl shadow-medium group-hover:shadow-large transition-all duration-300">
                <BookOpen className="h-7 w-7 text-white" />
              </div>
            </div>
            <Link to="/" className="group">
              <span className="text-2xl font-bold font-poppins bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent group-hover:from-primary group-hover:to-accent transition-all duration-300">
                BookFinder
              </span>
            </Link>
          </div>

          {/* Enhanced Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group relative flex items-center space-x-2 px-4 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                    active
                      ? 'bg-gradient-to-r from-primary to-primary-hover text-primary-foreground shadow-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/80'
                  }`}
                >
                  {/* Background gradient for hover effect on inactive items */}
                  {!active && (
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  )}
                  <Icon className={`h-4 w-4 relative z-10 ${active ? 'text-primary-foreground' : 'group-hover:text-primary'} transition-colors duration-300`} />
                  <span className="relative z-10 font-poppins">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Enhanced Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
              className="relative p-2 rounded-xl hover:bg-secondary/80 transition-all duration-300"
            >
              <div className="relative w-6 h-6">
                <Menu className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'}`} />
                <X className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'}`} />
              </div>
            </Button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 border-t border-border/50">
            <div className="space-y-1">
              {navigationItems.map((item, index) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`group flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                      active
                        ? 'bg-gradient-to-r from-primary to-primary-hover text-primary-foreground shadow-medium'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/80'
                    }`}
                    style={{ 
                      animationDelay: `${index * 50}ms`,
                      animation: isMobileMenuOpen ? 'slide-in 0.3s ease-out forwards' : undefined
                    }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {/* Background gradient for hover effect */}
                    {!active && (
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    )}
                    <Icon className={`h-5 w-5 relative z-10 ${active ? 'text-primary-foreground' : 'group-hover:text-primary'} transition-colors duration-300`} />
                    <span className="relative z-10 font-poppins">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;