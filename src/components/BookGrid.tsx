import React from 'react';
import { Book } from '@/types/book';
import BookCard from './BookCard';

interface BookGridProps {
  books: Book[];
  isLoading?: boolean;
  onBookClick?: (book: Book) => void;
}

const BookGrid: React.FC<BookGridProps> = ({ books, isLoading = false, onBookClick }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm-350:grid-cols-2 sm-440:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm-350:gap-6">
        {[...Array(12)].map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="bg-muted rounded-xl aspect-[3/4] mb-4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
              <div className="h-3 bg-muted rounded w-1/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.168 18.477 18.582 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-book-text mb-2">No books found</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Try adjusting your search terms or exploring different categories to discover amazing books.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm-350:grid-cols-2 sm-440:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm-350:gap-4 md:gap-6">
      {books.map((book) => (
        <BookCard
          key={book.key}
          book={book}
          onClick={onBookClick}
        />
      ))}
    </div>
  );
};

export default BookGrid;