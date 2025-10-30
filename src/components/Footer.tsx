import { Heart, Github, Twitter, Linkedin, BookOpen, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Modern footer component - completely redesigned
 * Features: improved layout, better social links, enhanced branding
 * Professional design with gradient accents and smooth animations
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Enhanced social media links
  const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com/kanumareddytarun', color: 'hover:text-gray-900' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com', color: 'hover:text-blue-400' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/kanumareddytarun/', color: 'hover:text-blue-600' },
  ];

  // Quick navigation links
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Search Books', href: '/search' },
    { name: 'My Favorites', href: '/favorites' },
    { name: 'About Us', href: '/about' },
  ];

  // Support links
  const supportLinks = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Help Center', href: '/help' },
  ];

  return (
    <footer className="bg-gradient-to-br from-muted/30 to-secondary/50 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Enhanced Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-hero rounded-2xl blur-lg opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-hero p-3 rounded-2xl shadow-medium">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
              </div>
              <span className="text-2xl font-bold font-poppins bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                BookFinder
              </span>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
              Discover your next favorite book with our powerful search engine. 
              Explore millions of titles, build your personal library, and connect with the world of literature.
            </p>
            
            {/* Enhanced Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative p-3 bg-background rounded-xl border border-border hover:border-primary transition-all duration-300 hover:shadow-medium hover:-translate-y-1"
                    aria-label={link.name}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Icon className={`h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-300 relative z-10`} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-semibold text-foreground text-lg font-poppins">Quick Links</h3>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <Link 
                  key={link.name}
                  to={link.href} 
                  className="block text-muted-foreground hover:text-primary transition-colors duration-300 hover:translate-x-1 transform"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Support Links */}
          <div className="space-y-6">
            <h3 className="font-semibold text-foreground text-lg font-poppins">Support</h3>
            <div className="space-y-3">
              {supportLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href} 
                  className="block text-muted-foreground hover:text-primary transition-colors duration-300 hover:translate-x-1 transform"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            
            {/* Copyright with Heart Animation */}
            <div className="flex items-center space-x-2 text-muted-foreground font-poppins">
              <span>© {currentYear} BookFinder. Made with</span>
              <Heart className="h-4 w-4 text-red-500 animate-pulse" />
              <span>for book lovers worldwide</span>
            </div>

            {/* Enhanced Credits */}
            <div className="text-sm text-muted-foreground font-poppins">
              Powered by{' '}
              <a 
                href="https://openlibrary.org" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-accent underline-offset-4 hover:underline transition-all duration-300"
              >
                Open Library API
              </a>
              {' '}| Designed by{' '}
              <a 
                href="https://kanumareddytarunportfolio.netlify.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-accent underline-offset-4 hover:underline transition-all duration-300"
              >
                Kanumareddy Tarun
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
