import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Book, BookSearchResponse } from '@/types/book';
import { searchBooks } from '@/services/bookApi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import BookCard from '@/components/BookCard';
import BookDetailsModal from '@/components/BookDetailsModal';
import { 
  Search as SearchIcon, 
  Filter, 
  BookOpen, 
  Loader2, 
  ChevronLeft, 
  ChevronRight,
  AlertCircle,
  X,
  Calendar,
  User,
  Globe,
  Hash,
  Settings,
  Sparkles
} from 'lucide-react';

/**
 * Modern Search page component - Advanced book search with enhanced sidebar filters
 * Features: real-time search, multiple filters, pagination, responsive grid
 * Professional LinkedIn-style sidebar with glassmorphism design
 */

interface SearchFilters {
  yearFrom: string;
  yearTo: string;
  authors: string[];
  subjects: string[];
  languages: string[];
}

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [books, setBooks] = useState<Book[]>([]);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  // Enhanced filters state
  const [filters, setFilters] = useState<SearchFilters>({
    yearFrom: '',
    yearTo: '',
    authors: [],
    subjects: [],
    languages: []
  });

  // Available filter options (these would typically come from API)
  const availableSubjects = [
    'Fiction', 'Non-fiction', 'Science', 'History', 'Biography', 'Romance', 
    'Mystery', 'Fantasy', 'Science Fiction', 'Children', 'Young Adult', 'Poetry',
    'Philosophy', 'Psychology', 'Technology', 'Business', 'Self-help', 'Health'
  ];

  const availableLanguages = [
    'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 
    'Russian', 'Chinese', 'Japanese', 'Arabic', 'Hindi'
  ];

  const resultsPerPage = 20;
  const totalPages = Math.ceil(totalResults / resultsPerPage);

  // Load initial search if query parameter exists
  useEffect(() => {
    const query = searchParams.get('q');
    if (query) {
      setSearchQuery(query);
      performSearch(query, filters, 1);
    }
  }, []);

  // Perform search with current parameters and filters
  const performSearch = async (title: string, currentFilters: SearchFilters = filters, page: number = 1) => {
    if (!title.trim()) return;

    setIsLoading(true);
    setError(null);
    
    try {
      const response: BookSearchResponse = await searchBooks({
        title: title.trim(),
        limit: resultsPerPage,
        offset: (page - 1) * resultsPerPage
      });

      let filteredBooks = response.docs;

      // Apply client-side filters (in a real app, these would be server-side)
      if (currentFilters.yearFrom || currentFilters.yearTo) {
        filteredBooks = filteredBooks.filter(book => {
          const year = book.first_publish_year;
          if (!year) return false;
          const fromYear = currentFilters.yearFrom ? parseInt(currentFilters.yearFrom) : 0;
          const toYear = currentFilters.yearTo ? parseInt(currentFilters.yearTo) : 9999;
          return year >= fromYear && year <= toYear;
        });
      }

      if (currentFilters.subjects.length > 0) {
        filteredBooks = filteredBooks.filter(book => 
          book.subject && book.subject.some(subject => 
            currentFilters.subjects.some(filter => 
              subject.toLowerCase().includes(filter.toLowerCase())
            )
          )
        );
      }

      if (currentFilters.languages.length > 0) {
        filteredBooks = filteredBooks.filter(book => 
          book.language && book.language.some(lang => 
            currentFilters.languages.some(filter => 
              lang.toLowerCase().includes(filter.toLowerCase())
            )
          )
        );
      }

      setBooks(filteredBooks);
      setTotalResults(filteredBooks.length);
      setCurrentPage(page);
      
      console.log(`🔍 Search results: ${filteredBooks.length} books after filtering`);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search books');
      setBooks([]);
      setTotalResults(0);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle search form submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchParams({ q: searchQuery.trim() });
      performSearch(searchQuery, filters, 1);
    }
  };

  // Handle filter changes
  const handleFilterChange = (filterType: keyof SearchFilters, value: any) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    if (searchQuery) {
      performSearch(searchQuery, newFilters, 1);
    }
  };

  // Handle subject filter toggle
  const toggleSubjectFilter = (subject: string) => {
    const newSubjects = filters.subjects.includes(subject)
      ? filters.subjects.filter(s => s !== subject)
      : [...filters.subjects, subject];
    handleFilterChange('subjects', newSubjects);
  };

  // Handle language filter toggle
  const toggleLanguageFilter = (language: string) => {
    const newLanguages = filters.languages.includes(language)
      ? filters.languages.filter(l => l !== language)
      : [...filters.languages, language];
    handleFilterChange('languages', newLanguages);
  };

  // Clear all filters
  const clearFilters = () => {
    const emptyFilters = {
      yearFrom: '',
      yearTo: '',
      authors: [],
      subjects: [],
      languages: []
    };
    setFilters(emptyFilters);
    if (searchQuery) {
      performSearch(searchQuery, emptyFilters, 1);
    }
  };

  // Handle pagination
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      performSearch(searchQuery, filters, newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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

  const hasActiveFilters = filters.yearFrom || filters.yearTo || filters.subjects.length > 0 || filters.languages.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/10">
      
      {/* Enhanced Search Header */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Page Title */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-2 rounded-full text-sm font-medium text-primary mb-4">
              <Sparkles className="h-4 w-4" />
              <span className="font-poppins">Advanced Search</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 font-poppins flex items-center justify-center space-x-3">
              <SearchIcon className="h-10 w-10 text-primary" />
              <span>Find Your Perfect Book</span>
            </h1>
            <p className="text-xl text-muted-foreground font-poppins">
              Discover from millions of books with powerful search and filtering
            </p>
          </div>

          {/* Enhanced Search Form */}
          <Card className="max-w-5xl mx-auto shadow-large animate-scale-in bg-gradient-card border-border/50">
            <CardContent className="p-8">
              <form onSubmit={handleSearch} className="space-y-6">
                
                {/* Main Search Input */}
                <div className="space-y-2">
                  <label htmlFor="search-title" className="text-sm font-semibold text-foreground font-poppins">
                    Search Books
                  </label>
                  <div className="relative group">
                    <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-muted-foreground group-focus-within:text-primary transition-colors duration-300" />
                    <Input
                      id="search-title"
                      type="text"
                      placeholder="Enter book title, author, or keywords..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 text-lg h-14 border-2 focus-visible:border-primary font-poppins"
                    />
                  </div>
                </div>

                {/* Search Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                  <Button 
                    type="submit" 
                    size="lg" 
                    disabled={!searchQuery.trim() || isLoading}
                    className="bg-gradient-to-r from-primary to-primary-hover hover:from-primary-hover hover:to-accent shadow-large font-poppins w-full sm:w-auto"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Searching...
                      </>
                    ) : (
                      <>
                        <SearchIcon className="h-5 w-5 mr-2" />
                        Search Books
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                    className="border-2 font-poppins w-full sm:w-auto"
                  >
                    <Filter className="h-5 w-5 mr-2" />
                    {showFilters ? 'Hide Filters' : 'Show Filters'}
                    {hasActiveFilters && (
                      <Badge variant="secondary" className="ml-2">
                        {[filters.subjects.length, filters.languages.length, filters.yearFrom ? 1 : 0, filters.yearTo ? 1 : 0]
                          .filter(n => n > 0).reduce((a, b) => a + b, 0)}
                      </Badge>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Enhanced Sidebar Filters */}
          {showFilters && (
            <aside className="lg:w-80 animate-slide-in">
              <Card className="sticky top-24 shadow-large bg-gradient-card border-border/50">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Settings className="h-5 w-5 text-primary" />
                      <CardTitle className="font-poppins">Filters</CardTitle>
                    </div>
                    {hasActiveFilters && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={clearFilters}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        Clear All
                      </Button>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  
                  {/* Publication Year Range */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <h3 className="font-semibold text-foreground font-poppins">Publication Year</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-muted-foreground font-poppins">From</label>
                        <Input
                          type="number"
                          placeholder="1900"
                          value={filters.yearFrom}
                          onChange={(e) => handleFilterChange('yearFrom', e.target.value)}
                          className="h-9 font-poppins"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground font-poppins">To</label>
                        <Input
                          type="number"
                          placeholder="2024"
                          value={filters.yearTo}
                          onChange={(e) => handleFilterChange('yearTo', e.target.value)}
                          className="h-9 font-poppins"
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Subject Filters */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Hash className="h-4 w-4 text-primary" />
                      <h3 className="font-semibold text-foreground font-poppins">Subjects</h3>
                    </div>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {availableSubjects.map((subject) => (
                        <div key={subject} className="flex items-center space-x-2">
                          <Checkbox
                            id={`subject-${subject}`}
                            checked={filters.subjects.includes(subject)}
                            onCheckedChange={() => toggleSubjectFilter(subject)}
                          />
                          <label 
                            htmlFor={`subject-${subject}`}
                            className="text-sm text-muted-foreground hover:text-foreground cursor-pointer font-poppins"
                          >
                            {subject}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Language Filters */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Globe className="h-4 w-4 text-primary" />
                      <h3 className="font-semibold text-foreground font-poppins">Languages</h3>
                    </div>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {availableLanguages.map((language) => (
                        <div key={language} className="flex items-center space-x-2">
                          <Checkbox
                            id={`language-${language}`}
                            checked={filters.languages.includes(language)}
                            onCheckedChange={() => toggleLanguageFilter(language)}
                          />
                          <label 
                            htmlFor={`language-${language}`}
                            className="text-sm text-muted-foreground hover:text-foreground cursor-pointer font-poppins"
                          >
                            {language}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </aside>
          )}

          {/* Results Area */}
          <main className="flex-1">
            
            {/* Results Header */}
            {(books.length > 0 || error) && (
              <div className="mb-8 animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  
                  {/* Results Count */}
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <span className="text-lg font-semibold text-foreground font-poppins">
                      {totalResults.toLocaleString()} books found
                    </span>
                    
                    {/* Active Filters Display */}
                    {hasActiveFilters && (
                      <div className="flex flex-wrap gap-1 ml-2">
                        {filters.subjects.map(subject => (
                          <Badge key={subject} variant="secondary" className="text-xs">
                            {subject}
                            <X 
                              className="h-3 w-3 ml-1 cursor-pointer" 
                              onClick={() => toggleSubjectFilter(subject)}
                            />
                          </Badge>
                        ))}
                        {filters.languages.map(language => (
                          <Badge key={language} variant="outline" className="text-xs">
                            {language}
                            <X 
                              className="h-3 w-3 ml-1 cursor-pointer" 
                              onClick={() => toggleLanguageFilter(language)}
                            />
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Page Info */}
                  {totalPages > 1 && (
                    <div className="text-sm text-muted-foreground font-poppins">
                      Page {currentPage} of {totalPages}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Error State */}
            {error && (
              <Card className="max-w-2xl mx-auto animate-fade-in border-destructive/20">
                <CardContent className="p-8 text-center">
                  <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2 font-poppins">Search Error</h3>
                  <p className="text-muted-foreground mb-4 font-poppins">{error}</p>
                  <Button 
                    onClick={() => performSearch(searchQuery, filters, currentPage)}
                    variant="outline"
                    className="font-poppins"
                  >
                    Try Again
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center py-16 animate-fade-in">
                <div className="text-center">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                  <span className="text-lg text-muted-foreground font-poppins">Searching books...</span>
                </div>
              </div>
            )}

            {/* Search Results Grid */}
            {!isLoading && !error && books.length > 0 && (
              <div className="space-y-8">
                
                {/* Books Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
                  {books.map((book, index) => (
                    <BookCard
                      key={`${book.key}-${currentPage}`}
                      book={book}
                      onViewDetails={handleViewDetails}
                      className="hover:scale-105 transition-all duration-300 animate-scale-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    />
                  ))}
                </div>

                {/* Enhanced Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center space-x-2 pt-8 animate-fade-in">
                    
                    {/* Previous Button */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1 || isLoading}
                      className="font-poppins"
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      Previous
                    </Button>

                    {/* Page Numbers */}
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const pageNum = currentPage - 2 + i;
                        if (pageNum < 1 || pageNum > totalPages) return null;
                        
                        return (
                          <Button
                            key={pageNum}
                            variant={pageNum === currentPage ? "default" : "outline"}
                            size="sm"
                            onClick={() => handlePageChange(pageNum)}
                            disabled={isLoading}
                            className="min-w-10 font-poppins"
                          >
                            {pageNum}
                          </Button>
                        );
                      })}
                    </div>

                    {/* Next Button */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages || isLoading}
                      className="font-poppins"
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* No Results State */}
            {!isLoading && !error && books.length === 0 && searchQuery && (
              <Card className="max-w-2xl mx-auto animate-fade-in">
                <CardContent className="p-8 text-center">
                  <SearchIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2 font-poppins">No books found</h3>
                  <p className="text-muted-foreground mb-4 font-poppins">
                    No books match your search criteria. Try adjusting your search terms or filters.
                  </p>
                  <div className="space-y-2 text-sm text-muted-foreground font-poppins">
                    <p>• Check your spelling</p>
                    <p>• Try broader search terms</p>
                    <p>• Remove some filters</p>
                  </div>
                  {hasActiveFilters && (
                    <Button 
                      onClick={clearFilters} 
                      variant="outline" 
                      className="mt-4 font-poppins"
                    >
                      Clear All Filters
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Empty State (No Search) */}
            {!isLoading && !error && books.length === 0 && !searchQuery && (
              <Card className="max-w-2xl mx-auto animate-fade-in">
                <CardContent className="p-8 text-center">
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2 font-poppins">Start Your Search</h3>
                  <p className="text-muted-foreground font-poppins">
                    Enter a book title above to start discovering amazing books!
                  </p>
                </CardContent>
              </Card>
            )}
          </main>
        </div>
      </div>

      {/* Book Details Modal */}
      <BookDetailsModal
        book={selectedBook}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default Search;