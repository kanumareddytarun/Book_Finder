import { useState, useEffect } from 'react';
import { Book } from '@/types/book';
import { getBookCoverUrl, getBookDetails } from '@/services/bookApi';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Heart, 
  X, 
  Calendar, 
  User, 
  BookOpen, 
  Globe, 
  Star, 
  Hash,
  Building,
  Loader2
} from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';

/**
 * Enhanced BookDetailsModal component - Mobile-first responsive design
 * Features: full-screen mobile view, improved desktop layout, smooth animations
 * Better typography and spacing for optimal readability across all devices
 */

interface BookDetailsModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
}

const BookDetailsModal = ({ book, isOpen, onClose }: BookDetailsModalProps) => {
  const [bookDetails, setBookDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen && book) {
      setBookDetails(null);
      setImageLoading(true);
      loadBookDetails();
    }
  }, [isOpen, book]);

  // Load detailed book information
  const loadBookDetails = async () => {
    if (!book) return;

    setIsLoading(true);
    try {
      const details = await getBookDetails(book.key);
      setBookDetails(details);
      console.log('📖 Loaded book details:', details);
    } catch (error) {
      console.error('❌ Failed to load book details:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!book) return null;

  const isBookFavorited = isFavorite(book.key);
  const coverUrl = getBookCoverUrl(book.cover_i, 'L');

  // Handle favorite toggle
  const handleFavoriteToggle = () => {
    if (isBookFavorited) {
      removeFromFavorites(book.key);
    } else {
      addToFavorites(book);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl w-full h-full sm:h-[90vh] sm:max-h-[90vh] overflow-hidden p-0 gap-0 bg-gradient-card border-border/50">
        
        {/* Enhanced Header */}
        <DialogHeader className="p-6 pb-4 border-b border-border/50">
          <div className="flex items-start justify-between gap-4">
            <DialogTitle className="text-2xl lg:text-3xl font-bold pr-8 line-clamp-2 font-poppins text-foreground">
              {book.title}
            </DialogTitle>
            <DialogClose asChild>
              <Button variant="ghost" size="sm" className="h-10 w-10 p-0 rounded-full hover:bg-background/80 transition-colors duration-300">
                <X className="h-5 w-5" />
              </Button>
            </DialogClose>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1">
          <div className="p-6">
            {/* Mobile-First Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Book Cover Section */}
              <div className="lg:col-span-1 space-y-6">
                <div className="relative aspect-[3/4] max-w-sm mx-auto lg:max-w-none overflow-hidden rounded-2xl bg-gradient-to-br from-muted to-secondary shadow-large">
                  {imageLoading && (
                    <div className="absolute inset-0 bg-muted animate-pulse flex items-center justify-center">
                      <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
                    </div>
                  )}
                  
                  <img
                    src={coverUrl}
                    alt={`Cover of ${book.title}`}
                    className={`w-full h-full object-cover transition-opacity duration-500 ${
                      imageLoading ? 'opacity-0' : 'opacity-100'
                    }`}
                    onLoad={() => setImageLoading(false)}
                    onError={() => setImageLoading(false)}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                </div>

                {/* Enhanced Favorite Button */}
                <Button
                  onClick={handleFavoriteToggle}
                  variant={isBookFavorited ? "destructive" : "outline"}
                  className="w-full h-12 text-lg font-semibold shadow-medium hover:shadow-large transition-all duration-300 font-poppins"
                >
                  <Heart className={`h-5 w-5 mr-2 ${isBookFavorited ? 'fill-current' : ''}`} />
                  {isBookFavorited ? 'Remove from Favorites' : 'Add to Favorites'}
                </Button>
              </div>

              {/* Book Information Section */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Basic Info */}
                <div className="space-y-6">
                  
                  {/* Authors */}
                  {book.author_name && (
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-primary/10 rounded-xl">
                        <User className="h-5 w-5 text-primary flex-shrink-0" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground mb-1 font-poppins">Authors</p>
                        <p className="text-muted-foreground text-lg font-poppins">{book.author_name.join(', ')}</p>
                      </div>
                    </div>
                  )}

                  {/* Publication Year */}
                  {book.first_publish_year && (
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-accent/10 rounded-xl">
                        <Calendar className="h-5 w-5 text-accent flex-shrink-0" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground mb-1 font-poppins">First Published</p>
                        <p className="text-muted-foreground text-lg font-poppins">{book.first_publish_year}</p>
                      </div>
                    </div>
                  )}

                  {/* Page Count */}
                  {book.page_count_median && (
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-success/10 rounded-xl">
                        <BookOpen className="h-5 w-5 text-success flex-shrink-0" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground mb-1 font-poppins">Pages</p>
                        <p className="text-muted-foreground text-lg font-poppins">{book.page_count_median} pages (median)</p>
                      </div>
                    </div>
                  )}

                  {/* Languages */}
                  {book.language && book.language.length > 0 && (
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-blue-500/10 rounded-xl">
                        <Globe className="h-5 w-5 text-blue-500 flex-shrink-0" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground mb-1 font-poppins">Languages</p>
                        <p className="text-muted-foreground text-lg font-poppins">{book.language.join(', ')}</p>
                      </div>
                    </div>
                  )}

                  {/* Publishers */}
                  {book.publisher && book.publisher.length > 0 && (
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-purple-500/10 rounded-xl">
                        <Building className="h-5 w-5 text-purple-500 flex-shrink-0" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground mb-1 font-poppins">Publishers</p>
                        <p className="text-muted-foreground text-lg font-poppins">{book.publisher.slice(0, 3).join(', ')}</p>
                        {book.publisher.length > 3 && (
                          <p className="text-sm text-muted-foreground font-poppins">+{book.publisher.length - 3} more</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <Separator />

                {/* Enhanced Ratings & Stats */}
                {(book.ratings_average || book.want_to_read_count || book.currently_reading_count) && (
                  <div className="space-y-6">
                    <h3 className="font-bold text-xl flex items-center space-x-2 font-poppins">
                      <Star className="h-6 w-6 text-accent" />
                      <span>Reader Statistics</span>
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {book.ratings_average && (
                        <div className="text-center p-6 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl border border-accent/20">
                          <p className="text-3xl font-bold text-accent mb-2 font-poppins">{book.ratings_average.toFixed(1)}</p>
                          <p className="text-sm text-muted-foreground font-semibold font-poppins">Average Rating</p>
                          {book.ratings_count && (
                            <p className="text-xs text-muted-foreground font-poppins">({book.ratings_count.toLocaleString()} ratings)</p>
                          )}
                        </div>
                      )}
                      
                      {book.want_to_read_count && (
                        <div className="text-center p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl border border-primary/20">
                          <p className="text-3xl font-bold text-primary mb-2 font-poppins">{book.want_to_read_count.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground font-semibold font-poppins">Want to Read</p>
                        </div>
                      )}
                      
                      {book.currently_reading_count && (
                        <div className="text-center p-6 bg-gradient-to-br from-success/10 to-success/5 rounded-2xl border border-success/20">
                          <p className="text-3xl font-bold text-success mb-2 font-poppins">{book.currently_reading_count.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground font-semibold font-poppins">Currently Reading</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Enhanced Subjects/Categories */}
                {book.subject && book.subject.length > 0 && (
                  <>
                    <Separator />
                    <div className="space-y-4">
                      <h3 className="font-bold text-xl font-poppins">Subjects & Categories</h3>
                      <div className="flex flex-wrap gap-2">
                        {book.subject.slice(0, 12).map((subject, index) => (
                          <Badge key={index} variant="secondary" className="text-sm px-3 py-1 font-poppins hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default">
                            {subject}
                          </Badge>
                        ))}
                        {book.subject.length > 12 && (
                          <Badge variant="outline" className="font-poppins">+{book.subject.length - 12} more</Badge>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {/* Enhanced ISBN Information */}
                {book.isbn && book.isbn.length > 0 && (
                  <>
                    <Separator />
                    <div className="space-y-4">
                      <h3 className="font-bold text-xl flex items-center space-x-2 font-poppins">
                        <Hash className="h-6 w-6 text-primary" />
                        <span>ISBN Numbers</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {book.isbn.slice(0, 6).map((isbn, index) => (
                          <div key={index} className="font-mono text-sm bg-muted/50 px-4 py-3 rounded-xl border border-border/50 font-poppins">
                            {isbn}
                          </div>
                        ))}
                      </div>
                      {book.isbn.length > 6 && (
                        <p className="text-sm text-muted-foreground font-poppins">+{book.isbn.length - 6} more ISBNs available</p>
                      )}
                    </div>
                  </>
                )}

                {/* Loading State for Additional Details */}
                {isLoading && (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-3" />
                      <span className="text-muted-foreground font-poppins">Loading additional details...</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default BookDetailsModal;