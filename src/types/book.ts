/**
 * TypeScript interfaces for Book Finder application
 * Defines the data structures used throughout the app
 * Based on Open Library API response format
 */

// Main book interface from Open Library API
export interface Book {
  key: string;                    // Unique identifier from Open Library
  title: string;                  // Book title
  author_name?: string[];         // Array of author names
  first_publish_year?: number;    // Year of first publication
  isbn?: string[];                // Array of ISBN numbers
  cover_i?: number;               // Cover image identifier
  subject?: string[];             // Book subjects/categories
  publisher?: string[];           // Publisher information
  publish_year?: number[];        // All publication years
  language?: string[];            // Languages the book is available in
  page_count_median?: number;     // Median page count
  ratings_average?: number;       // Average rating
  ratings_count?: number;         // Number of ratings
  want_to_read_count?: number;    // Want to read count
  currently_reading_count?: number; // Currently reading count
  already_read_count?: number;    // Already read count
}

// API response structure from Open Library
export interface BookSearchResponse {
  docs: Book[];                   // Array of books
  numFound: number;               // Total number of results
  start: number;                  // Starting index for pagination
  numFoundExact?: boolean;        // Whether the count is exact
}

// Search parameters for API calls
export interface SearchParams {
  title?: string;                 // Search by title
  author?: string;                // Search by author
  subject?: string;               // Search by subject
  limit?: number;                 // Number of results to return
  offset?: number;                // Offset for pagination
}

// Favorite book structure for localStorage
export interface FavoriteBook {
  key: string;                    // Book key for uniqueness
  title: string;                  // Book title
  author_name?: string[];         // Author names
  cover_i?: number;               // Cover image ID
  first_publish_year?: number;    // Publication year
  dateAdded: string;              // When added to favorites (ISO date string)
}

// Loading states for better UX
export interface LoadingState {
  isLoading: boolean;             // General loading state
  isSearching: boolean;           // Specific to search operations
  error?: string;                 // Error message if any
}

// Pagination info for search results
export interface PaginationInfo {
  currentPage: number;            // Current page number
  totalResults: number;           // Total number of results
  resultsPerPage: number;         // Results per page
  totalPages: number;             // Total number of pages
}