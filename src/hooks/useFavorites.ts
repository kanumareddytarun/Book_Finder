import { useState, useEffect } from 'react';
import { Book, FavoriteBook } from '@/types/book';

/**
 * Custom hook for managing favorite books
 * Uses localStorage for persistence across sessions
 * Provides methods to add, remove, and check favorites
 */

const FAVORITES_STORAGE_KEY = 'bookfinder-favorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoriteBook[]>([]);

  // Load favorites from localStorage on component mount
  useEffect(() => {
    const loadFavorites = () => {
      try {
        const storedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
        if (storedFavorites) {
          const parsedFavorites = JSON.parse(storedFavorites);
          setFavorites(Array.isArray(parsedFavorites) ? parsedFavorites : []);
          console.log('📚 Loaded', parsedFavorites.length, 'favorites from storage');
        }
      } catch (error) {
        console.error('❌ Error loading favorites:', error);
        // Reset to empty array if corrupted
        setFavorites([]);
      }
    };

    loadFavorites();
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
      console.log('💾 Saved', favorites.length, 'favorites to storage');
    } catch (error) {
      console.error('❌ Error saving favorites:', error);
    }
  }, [favorites]);

  /**
   * Add a book to favorites
   * @param book - Book object to add to favorites
   */
  const addToFavorites = (book: Book) => {
    // Check if book is already in favorites
    if (favorites.some(fav => fav.key === book.key)) {
      console.log('📖 Book already in favorites:', book.title);
      return;
    }

    // Create favorite book object
    const favoriteBook: FavoriteBook = {
      key: book.key,
      title: book.title,
      author_name: book.author_name,
      cover_i: book.cover_i,
      first_publish_year: book.first_publish_year,
      dateAdded: new Date().toISOString(),
    };

    // Add to favorites (most recent first)
    setFavorites(prev => [favoriteBook, ...prev]);
    console.log('❤️ Added to favorites:', book.title);
  };

  /**
   * Remove a book from favorites
   * @param bookKey - Book key to remove from favorites
   */
  const removeFromFavorites = (bookKey: string) => {
    const bookToRemove = favorites.find(fav => fav.key === bookKey);
    setFavorites(prev => prev.filter(fav => fav.key !== bookKey));
    
    if (bookToRemove) {
      console.log('💔 Removed from favorites:', bookToRemove.title);
    }
  };

  /**
   * Check if a book is in favorites
   * @param bookKey - Book key to check
   * @returns boolean indicating if book is favorited
   */
  const isFavorite = (bookKey: string): boolean => {
    return favorites.some(fav => fav.key === bookKey);
  };

  /**
   * Clear all favorites
   */
  const clearAllFavorites = () => {
    setFavorites([]);
    console.log('🗑️ Cleared all favorites');
  };

  /**
   * Get favorites count
   */
  const getFavoritesCount = (): number => {
    return favorites.length;
  };

  /**
   * Get favorites sorted by date added (newest first)
   */
  const getSortedFavorites = (): FavoriteBook[] => {
    return [...favorites].sort((a, b) => 
      new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
    );
  };

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    clearAllFavorites,
    getFavoritesCount,
    getSortedFavorites,
  };
};