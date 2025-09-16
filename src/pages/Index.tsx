import React from 'react';
import { Book } from 'lucide-react';
import BookSearch from '@/components/BookSearch';
import BookGrid from '@/components/BookGrid';
import BookDetails from '@/components/BookDetails';
import { useBookSearch } from '@/hooks/useBookSearch';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const {
    books,
    totalFound,
    isLoading,
    error,
    selectedBook,
    handleSearch,
    handleBookClick,
    closeBookDetails,
  } = useBookSearch();

  const { toast } = useToast();

  // Show error toast when search fails
  React.useEffect(() => {
    if (error) {
      toast({
        title: "Search Failed",
        description: "Unable to search books. Please try again.",
        variant: "destructive",
      });
    }
  }, [error, toast]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-hero text-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
              <Book className="w-12 h-12" />
            </div>
            <h1 className="text-4xl sm-350:text-5xl md:text-6xl font-bold">
              BookFinder
            </h1>
          </div>
          <p className="text-xl sm-350:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Discover your next great read from millions of books
          </p>
          
          {/* Search Component */}
          <BookSearch onSearch={handleSearch} isLoading={isLoading} />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {totalFound > 0 && (
          <div className="mb-8 text-center">
            <p className="text-lg text-muted-foreground">
              Found <span className="font-semibold text-primary">{totalFound.toLocaleString()}</span> books
              {totalFound > books.length && (
                <span className="text-sm ml-2">
                  (showing first {books.length})
                </span>
              )}
            </p>
          </div>
        )}

        <BookGrid
          books={books}
          isLoading={isLoading}
          onBookClick={handleBookClick}
        />
      </main>

      {/* Book Details Modal */}
      {selectedBook && (
        <BookDetails
          book={selectedBook}
          isOpen={!!selectedBook}
          onClose={closeBookDetails}
        />
      )}

      {/* Footer */}
      <footer className="bg-muted mt-20">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground">
            Powered by <a href="https://openlibrary.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Open Library</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
