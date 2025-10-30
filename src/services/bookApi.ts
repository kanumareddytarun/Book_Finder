import { Book, BookSearchResponse, SearchParams } from '@/types/book';

/**
 * API service for interacting with Open Library
 * Handles all book search operations and data fetching
 * Provides error handling and data transformation
 */

const BASE_URL = 'https://openlibrary.org';
const COVERS_URL = 'https://covers.openlibrary.org/b';

/**
 * Searches for books using Open Library API
 * @param params - Search parameters (title, author, etc.)
 * @returns Promise with search results
 */
export const searchBooks = async (params: SearchParams): Promise<BookSearchResponse> => {
  try {
    // Build query string from search parameters
    const queryParams = new URLSearchParams();
    
    if (params.title) queryParams.append('title', params.title);
    if (params.author) queryParams.append('author', params.author);
    if (params.subject) queryParams.append('subject', params.subject);
    
    // Set pagination parameters
    queryParams.append('limit', String(params.limit || 20));
    queryParams.append('offset', String(params.offset || 0));
    
    // Add fields to retrieve specific data
    queryParams.append('fields', 'key,title,author_name,first_publish_year,isbn,cover_i,subject,publisher,publish_year,language,page_count_median,ratings_average,ratings_count,want_to_read_count,currently_reading_count,already_read_count');

    const url = `${BASE_URL}/search.json?${queryParams.toString()}`;
    
    console.log('🔍 Searching books with URL:', url);
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Search failed: ${response.status} ${response.statusText}`);
    }
    
    const data: BookSearchResponse = await response.json();
    
    console.log(`📚 Found ${data.numFound} books`);
    
    return data;
    
  } catch (error) {
    console.error('❌ Error searching books:', error);
    throw new Error(error instanceof Error ? error.message : 'Failed to search books');
  }
};

/**
 * Gets book cover image URL
 * @param coverId - Cover image ID from Open Library
 * @param size - Image size ('S', 'M', 'L')
 * @returns Cover image URL or placeholder
 */
export const getBookCoverUrl = (coverId: number | undefined, size: 'S' | 'M' | 'L' = 'M'): string => {
  if (!coverId) {
    // Return a placeholder image for books without covers
    return `https://via.placeholder.com/300x400/e5e7eb/6b7280?text=No+Cover`;
  }
  
  return `${COVERS_URL}/id/${coverId}-${size}.jpg`;
};

/**
 * Gets detailed book information by key
 * @param key - Book key from Open Library
 * @returns Promise with detailed book information
 */
export const getBookDetails = async (key: string): Promise<any> => {
  try {
    const url = `${BASE_URL}${key}.json`;
    
    console.log('📖 Fetching book details for:', key);
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch book details: ${response.status}`);
    }
    
    const data = await response.json();
    
    return data;
    
  } catch (error) {
    console.error('❌ Error fetching book details:', error);
    throw new Error('Failed to fetch book details');
  }
};

/**
 * Searches for books by title only (simplified search)
 * @param title - Book title to search for
 * @param limit - Number of results to return
 * @returns Promise with search results
 */
export const searchBooksByTitle = async (title: string, limit: number = 20): Promise<Book[]> => {
  if (!title.trim()) {
    return [];
  }
  
  try {
    const response = await searchBooks({ title: title.trim(), limit });
    return response.docs;
  } catch (error) {
    console.error('❌ Error in searchBooksByTitle:', error);
    return [];
  }
};

/**
 * Gets popular/featured books (searches for common classics)
 * Used for homepage featured books section
 * @returns Promise with featured books
 */
export const getFeaturedBooks = async (): Promise<Book[]> => {
  try {
    // Search for some popular classics to showcase
    const featuredTitles = [
      'The Great Gatsby',
      'To Kill a Mockingbird', 
      'Pride and Prejudice',
      '1984',
      'The Catcher in the Rye',
      'Harry Potter'
    ];
    
    const randomTitle = featuredTitles[Math.floor(Math.random() * featuredTitles.length)];
    const response = await searchBooks({ title: randomTitle, limit: 6 });
    
    return response.docs.filter(book => book.cover_i); // Only return books with covers
    
  } catch (error) {
    console.error('❌ Error fetching featured books:', error);
    return [];
  }
};