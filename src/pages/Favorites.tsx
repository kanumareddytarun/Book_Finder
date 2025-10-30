import { useState } from 'react';
import { Book } from '@/types/book';
import { useFavorites } from '@/hooks/useFavorites';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import BookCard from '@/components/BookCard';
import BookDetailsModal from '@/components/BookDetailsModal';
import { 
  Heart, 
  BookOpen, 
  Trash2, 
  Calendar,
  Filter,
  SortAsc,
  SortDesc
} from 'lucide-react';

/**
 * Favorites page component - manages user's favorite books collection
 * Features: sort/filter options, bulk actions, detailed view
 * Uses localStorage for persistence across sessions
 */

type SortOption = 'dateAdded' | 'title' | 'author' | 'year';
type SortOrder = 'asc' | 'desc';

const Favorites = () => {
  const { favorites, clearAllFavorites, getSortedFavorites } = useFavorites();
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('dateAdded');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [filterYear, setFilterYear] = useState('');

  // Convert FavoriteBook to Book for compatibility
  const convertToBook = (favBook: any): Book => ({
    key: favBook.key,
    title: favBook.title,
    author_name: favBook.author_name,
    first_publish_year: favBook.first_publish_year,
    cover_i: favBook.cover_i,
  });

  // Get sorted and filtered favorites
  const getSortedAndFilteredFavorites = () => {
    let sortedFavorites = [...favorites];

    // Apply year filter
    if (filterYear) {
      const year = parseInt(filterYear);
      sortedFavorites = sortedFavorites.filter(book => 
        book.first_publish_year === year
      );
    }

    // Apply sorting
    sortedFavorites.sort((a, b) => {
      let aValue: any, bValue: any;

      switch (sortBy) {
        case 'dateAdded':
          aValue = new Date(a.dateAdded).getTime();
          bValue = new Date(b.dateAdded).getTime();
          break;
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'author':
          aValue = (a.author_name?.[0] || '').toLowerCase();
          bValue = (b.author_name?.[0] || '').toLowerCase();
          break;
        case 'year':
          aValue = a.first_publish_year || 0;
          bValue = b.first_publish_year || 0;
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return sortedFavorites;
  };

  const displayedFavorites = getSortedAndFilteredFavorites();

  // Get unique years for filter
  const availableYears = [...new Set(
    favorites
      .map(book => book.first_publish_year)
      .filter(year => year)
  )].sort((a, b) => (b || 0) - (a || 0));

  // Handle book details modal
  const handleViewDetails = (book: Book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBook(null);
  };

  // Handle clear all favorites with confirmation
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to remove all books from your favorites? This action cannot be undone.')) {
      clearAllFavorites();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      
      {/* Header Section */}
      <section className="bg-gradient-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Page Title */}
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2 flex items-center justify-center space-x-2">
              <Heart className="h-8 w-8 text-red-500" />
              <span>My Favorites</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Your personal collection of favorite books
            </p>
          </div>

          {/* Stats and Controls */}
          {favorites.length > 0 && (
            <Card className="max-w-4xl mx-auto shadow-medium animate-scale-in">
              <CardContent className="p-6">
                
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-secondary rounded-lg">
                    <p className="text-2xl font-bold text-primary">{favorites.length}</p>
                    <p className="text-sm text-muted-foreground">Total Books</p>
                  </div>
                  <div className="text-center p-4 bg-secondary rounded-lg">
                    <p className="text-2xl font-bold text-accent">{availableYears.length}</p>
                    <p className="text-sm text-muted-foreground">Different Years</p>
                  </div>
                  <div className="text-center p-4 bg-secondary rounded-lg">
                    <p className="text-2xl font-bold text-success">
                      {Math.round(favorites.reduce((acc, book) => acc + (book.first_publish_year || 0), 0) / favorites.length) || 'N/A'}
                    </p>
                    <p className="text-sm text-muted-foreground">Avg. Year</p>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex flex-col sm:flex-row gap-4 items-end">
                  
                  {/* Sort Controls */}
                  <div className="flex-1 space-y-2">
                    <label className="text-sm font-medium text-foreground">Sort By</label>
                    <div className="flex gap-2">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="flex-1 px-3 py-2 border border-input rounded-md bg-background text-foreground"
                      >
                        <option value="dateAdded">Date Added</option>
                        <option value="title">Title</option>
                        <option value="author">Author</option>
                        <option value="year">Publication Year</option>
                      </select>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                        aria-label={`Sort ${sortOrder === 'asc' ? 'descending' : 'ascending'}`}
                      >
                        {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  {/* Year Filter */}
                  <div className="flex-1 space-y-2">
                    <label className="text-sm font-medium text-foreground">Filter by Year</label>
                    <select
                      value={filterYear}
                      onChange={(e) => setFilterYear(e.target.value)}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                    >
                      <option value="">All Years</option>
                      {availableYears.map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>

                  {/* Clear All Button */}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleClearAll}
                    className="whitespace-nowrap"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear All
                  </Button>
                </div>

                {/* Active Filters */}
                {filterYear && (
                  <div className="mt-4 flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Active filters:</span>
                    <Badge variant="secondary" className="cursor-pointer" onClick={() => setFilterYear('')}>
                      Year: {filterYear} ×
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Favorites Grid Section */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Results Info */}
          {displayedFavorites.length > 0 && (
            <div className="mb-6 animate-fade-in">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <span className="text-lg font-medium text-foreground">
                  Showing {displayedFavorites.length} of {favorites.length} books
                </span>
              </div>
            </div>
          )}

          {/* Favorites Grid */}
          {displayedFavorites.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 animate-fade-in">
              {displayedFavorites.map((favBook, index) => (
                <BookCard
                  key={`${favBook.key}-${Date.now()}`}
                  book={convertToBook(favBook)}
                  onViewDetails={handleViewDetails}
                  className="animate-scale-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                />
              ))}
            </div>
          ) : favorites.length === 0 ? (
            // Empty State - No Favorites
            <Card className="max-w-2xl mx-auto animate-fade-in">
              <CardContent className="p-8 text-center">
                <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No Favorites Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Start building your personal library by adding books to your favorites!
                </p>
                <div className="space-y-2 text-sm text-muted-foreground mb-6">
                  <p>• Search for books you love</p>
                  <p>• Click the heart icon to save them</p>
                  <p>• Build your personal collection</p>
                </div>
                <Button onClick={() => window.location.href = '/search'}>
                  <BookOpen className="h-4 w-4 mr-2" />
                  Start Searching
                </Button>
              </CardContent>
            </Card>
          ) : (
            // Filtered Empty State
            <Card className="max-w-2xl mx-auto animate-fade-in">
              <CardContent className="p-8 text-center">
                <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No books match your filters</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filter settings to see more books.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setFilterYear('');
                    setSortBy('dateAdded');
                    setSortOrder('desc');
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          )}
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

export default Favorites;