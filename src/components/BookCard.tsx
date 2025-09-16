import React from 'react';
import { Book, Calendar, Users, BookOpen } from 'lucide-react';
import { Book as BookType } from '@/types/book';
import { getCoverUrl } from '@/services/bookApi';

interface BookCardProps {
  book: BookType;
  onClick?: (book: BookType) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onClick }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = '/placeholder.svg';
  };

  return (
    <div
      className="group bg-gradient-card backdrop-blur-sm border border-border rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer transform hover:scale-105"
      onClick={() => onClick?.(book)}
    >
      {/* Book Cover */}
      <div className="relative aspect-[3/4] bg-muted overflow-hidden">
        {book.cover_i ? (
          <img
            src={getCoverUrl(book.cover_i, 'M')}
            alt={`Cover of ${book.title}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={handleImageError}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-book-page">
            <Book className="w-16 h-16 text-book-spine/40" />
          </div>
        )}
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Book Details */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="font-bold text-book-text line-clamp-2 text-sm sm-350:text-base group-hover:text-primary transition-colors duration-200">
          {book.title}
        </h3>

        {/* Author */}
        {book.author_name && book.author_name.length > 0 && (
          <div className="flex items-center gap-2 text-muted-foreground text-xs sm-350:text-sm">
            <Users className="w-4 h-4 flex-shrink-0" />
            <span className="line-clamp-1">
              {book.author_name.slice(0, 2).join(', ')}
              {book.author_name.length > 2 && ` +${book.author_name.length - 2} more`}
            </span>
          </div>
        )}

        {/* Publication Year */}
        {book.first_publish_year && (
          <div className="flex items-center gap-2 text-muted-foreground text-xs sm-350:text-sm">
            <Calendar className="w-4 h-4 flex-shrink-0" />
            <span>{book.first_publish_year}</span>
          </div>
        )}

        {/* Page count */}
        {book.number_of_pages_median && (
          <div className="flex items-center gap-2 text-muted-foreground text-xs sm-350:text-sm">
            <BookOpen className="w-4 h-4 flex-shrink-0" />
            <span>{book.number_of_pages_median} pages</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;