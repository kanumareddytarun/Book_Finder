import { useState } from 'react';
import { Book } from '@/types/book';
import { getBookCoverUrl } from '@/services/bookApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Eye, Calendar, User } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';

/**
 * Enhanced BookCard component - Modern card design with consistent alignment
 * Features: improved layout, better hover effects, consistent button placement
 * Ensures all cards have the same height and aligned elements
 */

interface BookCardProps {
  book: Book;
  onViewDetails: (book: Book) => void;
  className?: string;
  style?: React.CSSProperties;
}

const BookCard = ({ book, onViewDetails, className = '', style }: BookCardProps) => {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const { favorites, addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

  // Extract book information with fallbacks
  const title = book.title || 'Unknown Title';
  const authors = book.author_name?.join(', ') || 'Unknown Author';
  const year = book.first_publish_year;
  const coverUrl = getBookCoverUrl(book.cover_i, 'M');
  const isBookFavorited = isFavorite(book.key);

  // Handle favorite toggle
  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (isBookFavorited) {
      removeFromFavorites(book.key);
    } else {
      addToFavorites(book);
    }
  };

  // Handle image loading states
  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleImageError = () => {
    setImageLoading(false);
    setImageError(true);
  };

  return (
    <Card 
      className={`group h-full flex flex-col bg-gradient-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2 cursor-pointer border-border/50 ${className}`}
      onClick={() => onViewDetails(book)}
      style={style}
    >
      {/* Enhanced Book Cover Section */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-xl bg-gradient-to-br from-muted to-secondary">
        {imageLoading && (
          <div className="absolute inset-0 bg-muted animate-pulse flex items-center justify-center">
            <div className="text-muted-foreground font-poppins text-sm">Loading...</div>
          </div>
        )}
        
        {!imageError ? (
          <img
            src={coverUrl}
            alt={`Cover of ${title}`}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
              imageLoading ? 'opacity-0' : 'opacity-100'
            }`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-muted to-secondary flex flex-col items-center justify-center text-muted-foreground">
            <div className="text-5xl mb-3">📚</div>
            <div className="text-sm text-center px-4 font-poppins">No Cover Available</div>
          </div>
        )}

        {/* Enhanced Favorite Button Overlay */}
        <Button
          size="sm"
          variant="secondary"
          className={`absolute top-3 right-3 p-2.5 h-auto rounded-full shadow-large backdrop-blur-sm border transition-all duration-300 ${
            isBookFavorited 
              ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-glow border-red-500' 
              : 'bg-background/90 hover:bg-background border-border/50 hover:border-primary'
          }`}
          onClick={handleFavoriteToggle}
          aria-label={isBookFavorited ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart 
            className={`h-4 w-4 transition-all duration-300 ${
              isBookFavorited ? 'fill-current scale-110' : ''
            }`} 
          />
        </Button>

        {/* Hover Overlay Effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Enhanced Book Information - Fixed Height for Consistency */}
      <CardContent className="flex-1 flex flex-col p-5 space-y-3">
        {/* Title - Full display with wrapping */}
        <h3 className="font-bold text-lg leading-tight text-foreground group-hover:text-primary transition-colors duration-300 font-poppins">
          {title}
        </h3>

        {/* Author */}
        <div className="flex items-center space-x-2 text-muted-foreground">
          <User className="h-4 w-4 flex-shrink-0 text-primary" />
          <span className="text-sm line-clamp-1 font-poppins">{authors}</span>
        </div>

        {/* Publication Year */}
        {year && (
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Calendar className="h-4 w-4 flex-shrink-0 text-primary" />
            <span className="text-sm font-poppins">{year}</span>
          </div>
        )}

        {/* Subjects/Categories - Consistent spacing */}
        <div className="flex-1 flex items-start">
          {book.subject && book.subject.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {book.subject.slice(0, 2).map((subject, index) => (
                <Badge key={index} variant="secondary" className="text-xs font-poppins">
                  {subject.length > 12 ? `${subject.substring(0, 12)}...` : subject}
                </Badge>
              ))}
              {book.subject.length > 2 && (
                <Badge variant="outline" className="text-xs font-poppins">
                  +{book.subject.length - 2}
                </Badge>
              )}
            </div>
          )}
        </div>
      </CardContent>

      {/* Enhanced Action Button - Always at bottom */}
      <CardFooter className="p-5 pt-0">
        <Button
          className="w-full bg-gradient-to-r from-primary to-primary-hover hover:from-primary-hover hover:to-accent text-primary-foreground font-semibold shadow-medium hover:shadow-large transition-all duration-300 font-poppins group-hover:scale-105"
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(book);
          }}
        >
          <Eye className="h-4 w-4 mr-2" />
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BookCard;