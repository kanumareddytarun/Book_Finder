import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Search, 
  Heart, 
  Database, 
  Zap, 
  Shield,
  Github,
  ExternalLink,
  Users,
  Globe,
  Star
} from 'lucide-react';

/**
 * About page component - information about the BookFinder application
 * Features: app overview, features showcase, technology stack, credits
 * Professional layout with engaging visuals and call-to-action
 */

const About = () => {
  // Feature highlights with icons and descriptions
  const features = [
    {
      icon: Search,
      title: 'Powerful Search',
      description: 'Search through millions of books by title, author, or subject with real-time results.',
      color: 'text-primary'
    },
    {
      icon: Heart,
      title: 'Personal Library',
      description: 'Save your favorite books and build a personalized collection that persists across sessions.',
      color: 'text-red-500'
    },
    {
      icon: Database,
      title: 'Rich Metadata',
      description: 'Access comprehensive book information including ratings, subjects, ISBNs, and publication details.',
      color: 'text-green-500'
    },
    {
      icon: Zap,
      title: 'Fast & Responsive',
      description: 'Lightning-fast search results with smooth animations and responsive design for all devices.',
      color: 'text-amber-500'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your data stays local. We use localStorage for favorites and never track your reading habits.',
      color: 'text-blue-500'
    },
    {
      icon: Globe,
      title: 'Open Source',
      description: 'Built with modern web technologies and powered by the Open Library API for free access.',
      color: 'text-purple-500'
    },
  ];

  // Technology stack
  const technologies = [
    { name: 'React', description: 'Modern UI library' },
    { name: 'TypeScript', description: 'Type-safe development' },
    { name: 'Tailwind CSS', description: 'Utility-first styling' },
    { name: 'Vite', description: 'Fast build tool' },
    { name: 'Open Library API', description: 'Book data source' },
    { name: 'localStorage', description: 'Client-side storage' },
  ];

  return (
    <div className="min-h-screen bg-background">
      
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center space-y-6 animate-fade-in-up">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl inline-block mb-6">
              <BookOpen className="h-16 w-16 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              About
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-amber-200 block">
                BookFinder
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              A modern, open-source book discovery platform built for readers, by readers
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* Mission Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8">Our Mission</h2>
          <div className="prose prose-lg mx-auto text-muted-foreground">
            <p className="text-xl leading-relaxed">
              BookFinder was created to make book discovery simple, fast, and enjoyable. 
              We believe that everyone deserves access to the world's knowledge and stories, 
              which is why we built a free, open-source platform that connects readers with 
              millions of books through the Open Library's vast database.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Powerful Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover what makes BookFinder the perfect tool for book lovers and researchers
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={feature.title} className="text-center shadow-medium hover:shadow-large transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader>
                  <div className={`inline-flex p-3 rounded-xl bg-secondary ${feature.color} mb-4`}>
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Built with Modern Tech</h2>
            <p className="text-lg text-muted-foreground">
              BookFinder uses cutting-edge technologies to deliver the best user experience
            </p>
          </div>

          {/* Tech Stack Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
            {technologies.map((tech, index) => (
              <div key={tech.name} className="flex items-center space-x-3 p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors duration-200">
                <div className="w-3 h-3 bg-primary rounded-full flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-foreground">{tech.name}</p>
                  <p className="text-sm text-muted-foreground">{tech.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">By the Numbers</h2>
            <p className="text-lg text-muted-foreground">
              The incredible reach of our book database
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '41M+', label: 'Books Catalogued', icon: BookOpen },
              { number: '5M+', label: 'Authors Listed', icon: Users },
              { number: '200+', label: 'Languages', icon: Globe },
              { number: '100%', label: 'Free Access', icon: Star },
            ].map((stat, index) => (
              <div key={stat.label} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="bg-white rounded-2xl p-8 shadow-medium hover:shadow-large transition-all duration-300">
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-4" />
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credits & Links */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Credits */}
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8">Credits & Acknowledgments</h2>
            
            <Card className="text-left shadow-medium">
              <CardContent className="p-8 space-y-6">
                
                {/* Open Library */}
                <div className="flex items-start space-x-4">
                  <Database className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Open Library</h3>
                    <p className="text-muted-foreground mb-3">
                      BookFinder is powered by the Open Library, an initiative of the Internet Archive. 
                      Their mission to provide universal access to all knowledge makes projects like this possible.
                    </p>
                    <a 
                      href="https://openlibrary.org" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-primary hover:text-primary-hover transition-colors duration-200"
                    >
                      <span>Visit Open Library</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Open Source */}
                <div className="flex items-start space-x-4">
                  <Github className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Open Source Community</h3>
                    <p className="text-muted-foreground mb-3">
                      Built with love using open-source technologies including React, TypeScript, 
                      and Tailwind CSS. Special thanks to all the maintainers and contributors 
                      who make these tools available for everyone.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center space-y-6 animate-fade-in">
            <h3 className="text-2xl font-bold text-foreground">Ready to Start Exploring?</h3>
            <p className="text-lg text-muted-foreground">
              Join thousands of readers discovering their next great book
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="shadow-medium" onClick={() => window.location.href = '/search'}>
                <Search className="h-5 w-5 mr-2" />
                Start Searching
              </Button>
              <Button size="lg" variant="outline" onClick={() => window.location.href = '/'}>
                <BookOpen className="h-5 w-5 mr-2" />
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;