import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { searchBooks } from '@/services/bookApi';
import { SearchParams, Book } from '@/types/book';

export const useBookSearch = () => {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ['books', searchParams],
    queryFn: () => searchBooks(searchParams!),
    enabled: !!searchParams,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
  };

  const handleBookClick = (book: Book) => {
    setSelectedBook(book);
  };

  const closeBookDetails = () => {
    setSelectedBook(null);
  };

  return {
    books: data?.docs || [],
    totalFound: data?.numFound || 0,
    isLoading,
    error,
    selectedBook,
    handleSearch,
    handleBookClick,
    closeBookDetails,
  };
};