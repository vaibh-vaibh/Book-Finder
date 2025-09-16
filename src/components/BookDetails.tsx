import React from 'react';
import { X, Calendar, Users, BookOpen, Globe, Building, Hash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Book } from '@/types/book';
import { getCoverUrl } from '@/services/bookApi';

interface BookDetailsProps {
  book: Book;
  isOpen: boolean;
  onClose: () => void;
}

const BookDetails: React.FC<BookDetailsProps> = ({ book, isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = '/placeholder.svg';
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-background border border-border rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-card-hover animate-in slide-in-from-bottom-4 duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-book-text">Book Details</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            className="rounded-full w-10 h-10 p-0"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Book Cover */}
            <div className="lg:col-span-1">
              <div className="aspect-[3/4] bg-muted rounded-xl overflow-hidden shadow-card">
                {book.cover_i ? (
                  <img
                    src={getCoverUrl(book.cover_i, 'L')}
                    alt={`Cover of ${book.title}`}
                    className="w-full h-full object-cover"
                    onError={handleImageError}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-book-page">
                    <BookOpen className="w-24 h-24 text-book-spine/40" />
                  </div>
                )}
              </div>
            </div>

            {/* Book Information */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-book-text mb-2 leading-tight">
                  {book.title}
                </h1>
              </div>

              <div className="grid grid-cols-1 sm-350:grid-cols-2 gap-4">
                {/* Authors */}
                {book.author_name && book.author_name.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-book-text mb-1">Authors</p>
                      <p className="text-muted-foreground text-sm">
                        {book.author_name.join(', ')}
                      </p>
                    </div>
                  </div>
                )}

                {/* Publication Year */}
                {book.first_publish_year && (
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-book-text mb-1">First Published</p>
                      <p className="text-muted-foreground text-sm">{book.first_publish_year}</p>
                    </div>
                  </div>
                )}

                {/* Page Count */}
                {book.number_of_pages_median && (
                  <div className="flex items-start gap-3">
                    <BookOpen className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-book-text mb-1">Pages</p>
                      <p className="text-muted-foreground text-sm">{book.number_of_pages_median}</p>
                    </div>
                  </div>
                )}

                {/* Languages */}
                {book.language && book.language.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-book-text mb-1">Languages</p>
                      <p className="text-muted-foreground text-sm">
                        {book.language.slice(0, 3).join(', ')}
                        {book.language.length > 3 && ` +${book.language.length - 3} more`}
                      </p>
                    </div>
                  </div>
                )}

                {/* Publishers */}
                {book.publisher && book.publisher.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Building className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-book-text mb-1">Publishers</p>
                      <p className="text-muted-foreground text-sm">
                        {book.publisher.slice(0, 2).join(', ')}
                        {book.publisher.length > 2 && ` +${book.publisher.length - 2} more`}
                      </p>
                    </div>
                  </div>
                )}

                {/* ISBN */}
                {book.isbn && book.isbn.length > 0 && (
                  <div className="flex items-start gap-3 sm-350:col-span-2">
                    <Hash className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-book-text mb-1">ISBN</p>
                      <p className="text-muted-foreground text-sm font-mono">
                        {book.isbn[0]}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Subjects */}
              {book.subject && book.subject.length > 0 && (
                <div>
                  <p className="font-medium text-book-text mb-3">Subjects</p>
                  <div className="flex flex-wrap gap-2">
                    {book.subject.slice(0, 10).map((subject, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm border border-accent/20"
                      >
                        {subject}
                      </span>
                    ))}
                    {book.subject.length > 10 && (
                      <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
                        +{book.subject.length - 10} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;