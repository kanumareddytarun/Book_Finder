import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Book } from '@/types/book';
import { searchBooksByTitle, getFeaturedBooks } from '@/services/bookApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import BookCard from '@/components/BookCard';
import BookDetailsModal from '@/components/BookDetailsModal';
import { Search, BookOpen, Heart, Star, TrendingUp, Loader2, Sparkles, ArrowRight } from 'lucide-react';

/**
 * Modern Home page component - completely redesigned landing page
 * Features: enhanced hero section with example queries, trending books showcase
 * Professional animations and glassmorphism design elements
 */

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentExample, setCurrentExample] = useState(0);

  // Example queries to inspire users
  const exampleQueries = [
    '"Harry Potter"',
    '"The Great Gatsby"',
    '"Rich Dad Poor Dad"',
    '"1984"',
    '"To Kill a Mockingbird"',
    '"Pride and Prejudice"'
  ];

  // Rotate example queries
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentExample((prev) => (prev + 1) % exampleQueries.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Load featured books on component mount
  useEffect(() => {
    loadFeaturedBooks();
  }, []);

  // Load featured books from API
  const loadFeaturedBooks = async () => {
    setIsLoading(true);
    try {
      const books = await getFeaturedBooks();
      setFeaturedBooks(books);
    } catch (error) {
      console.error('❌ Failed to load featured books:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle search submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Handle example query click
  const handleExampleClick = (example: string) => {
    const cleanExample = example.replace(/"/g, '');
    setSearchQuery(cleanExample);
    navigate(`/search?q=${encodeURIComponent(cleanExample)}`);
  };

  // Handle book details modal
  const handleViewDetails = (book: Book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBook(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-hover to-accent text-white overflow-hidden min-h-[90vh] flex items-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse-glow"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-accent/20 rounded-full blur-3xl animate-bounce-gentle"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/3 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center space-y-8">
            
            {/* Hero Title with Enhanced Typography */}
            <div className="space-y-6 animate-fade-in-up">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="h-4 w-4 text-accent" />
                <span>Discover millions of books instantly</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-poppins leading-tight">
                Find Your Next
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-yellow-200 to-orange-300 drop-shadow-lg">
                  Great Read
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-poppins">
                Search through millions of books, discover hidden gems, and build your personal digital library with our AI-powered book discovery platform
              </p>
            </div>

            {/* Enhanced Search Form */}
            <div className="max-w-3xl mx-auto animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <form onSubmit={handleSearch} className="relative">
                <div className="relative group">
                  {/* Glassmorphism Search Container */}
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 group-hover:bg-white/15 transition-all duration-300"></div>
                  <div className="relative flex flex-col sm:flex-row gap-4 p-6">
                    
                    {/* Search Input with Floating Label */}
                    <div className="flex-1 relative">
                      <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-white/70" />
                      <Input
                        type="text"
                        placeholder="Search for any book, author, or subject..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-4 pr-12 py-4 text-lg bg-transparent border-0 text-white placeholder-white/70 focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-0 font-poppins"
                      />
                    </div>
                    
                    {/* Search Button */}
                    <Button 
                      type="submit"
                      size="lg"
                      className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4 text-lg shadow-large hover:shadow-glow transition-all duration-300 font-poppins"
                    >
                      <Search className="h-5 w-5 mr-2" />
                      Search Books
                    </Button>
                  </div>
                </div>
              </form>

              {/* Example Queries */}
              <div className="mt-6 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                <p className="text-white/80 text-sm mb-3 font-poppins">Try searching for:</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {exampleQueries.map((example, index) => (
                    <button
                      key={example}
                      onClick={() => handleExampleClick(example)}
                      className={`px-4 py-2 rounded-full text-sm transition-all duration-300 font-poppins ${
                        index === currentExample
                          ? 'bg-accent text-white shadow-glow scale-110'
                          : 'bg-white/10 text-white/90 hover:bg-white/20 hover:scale-105'
                      }`}
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Enhanced Feature Highlights */}
            <div className="grid sm:grid-cols-3 gap-8 max-w-5xl mx-auto mt-16 animate-fade-in" style={{ animationDelay: '0.9s' }}>
              {[
                { 
                  icon: BookOpen, 
                  title: '41M+ Books', 
                  desc: 'Vast collection from Open Library',
                  gradient: 'from-blue-400 to-purple-500'
                },
                { 
                  icon: Heart, 
                  title: 'Personal Library', 
                  desc: 'Save and organize your favorites',
                  gradient: 'from-pink-400 to-red-500'
                },
                { 
                  icon: Star, 
                  title: 'Rich Metadata', 
                  desc: 'Detailed book information & ratings',
                  gradient: 'from-yellow-400 to-orange-500'
                },
              ].map((feature, index) => (
                <div key={index} className="group text-center">
                  <div className="relative mb-6">
                    <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} rounded-2xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-300`}></div>
                    <div className="relative bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 group-hover:bg-white/15 transition-all duration-300">
                      <feature.icon className="h-10 w-10 text-white mx-auto" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 font-poppins">{feature.title}</h3>
                  <p className="text-white/80 text-sm font-poppins">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Smooth Transition to Next Section */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* Enhanced Trending Books Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-2 rounded-full text-sm font-medium text-primary mb-4">
              <TrendingUp className="h-4 w-4" />
              <span className="font-poppins">What's Popular</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 font-poppins">
              Trending & Popular Books
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-poppins">
              Discover the most sought-after books that readers are loving right now
            </p>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-16">
              <div className="text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                <span className="text-lg text-muted-foreground font-poppins">Discovering amazing books...</span>
              </div>
            </div>
          )}

          {/* Books Grid */}
          {!isLoading && featuredBooks.length > 0 && (
            <div className="space-y-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-8 animate-fade-in">
                {featuredBooks.map((book, index) => (
                  <BookCard
                    key={book.key}
                    book={book}
                    onViewDetails={handleViewDetails}
                    className="group hover:scale-105 transition-all duration-300 animate-scale-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  />
                ))}
              </div>

              {/* View More Button */}
              <div className="text-center animate-fade-in">
                <Button 
                  onClick={() => navigate('/search')} 
                  size="lg"
                  className="bg-gradient-to-r from-primary to-primary-hover hover:from-primary-hover hover:to-accent text-white font-semibold px-8 py-4 shadow-large hover:shadow-glow transition-all duration-300 font-poppins group"
                >
                  <span>Explore More Books</span>
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && featuredBooks.length === 0 && (
            <div className="text-center py-16 animate-fade-in">
              <div className="bg-gradient-card rounded-3xl p-12 max-w-2xl mx-auto shadow-large">
                <BookOpen className="h-20 w-20 text-muted-foreground mx-auto mb-6" />
                <h3 className="text-2xl font-semibold text-foreground mb-4 font-poppins">No featured books available</h3>
                <p className="text-muted-foreground mb-8 text-lg font-poppins">But don't worry! There are millions of books waiting to be discovered.</p>
                <Button onClick={() => navigate('/search')} size="lg" className="font-poppins">
                  <Search className="h-5 w-5 mr-2" />
                  Start Your Search Journey
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Enhanced Call to Action Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10">
        <div className="max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8 animate-fade-in">
          <div className="bg-gradient-card rounded-3xl p-12 lg:p-16 shadow-large border border-border/50">
            <div className="mb-8">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-2 rounded-full text-sm font-medium text-primary mb-6">
                <Sparkles className="h-4 w-4" />
                <span className="font-poppins">Ready to Begin?</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 font-poppins">
                Build Your Dream Library
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-poppins">
                Join thousands of book lovers who've discovered their next favorite read. 
                Start exploring millions of books and create your personal collection today.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-primary-hover hover:from-primary-hover hover:to-accent text-white font-semibold px-8 py-4 shadow-large hover:shadow-glow transition-all duration-300 font-poppins group"
                onClick={() => navigate('/search')}
              >
                <Search className="h-5 w-5 mr-2" />
                <span>Start Searching Now</span>
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8 py-4 transition-all duration-300 font-poppins"
                onClick={() => navigate('/about')}
              >
                <BookOpen className="h-5 w-5 mr-2" />
                Learn More About Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Book Details Modal */}
      <BookDetailsModal
        book={selectedBook}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default Home;