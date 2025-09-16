import { SearchParams, SearchResponse } from "@/types/book";

const BASE_URL = "https://openlibrary.org";

export const searchBooks = async (params: SearchParams): Promise<SearchResponse> => {
  const searchParams = new URLSearchParams();
  
  if (params.title) {
    searchParams.append('title', params.title);
  }
  
  if (params.author) {
    searchParams.append('author', params.author);
  }
  
  if (params.subject) {
    searchParams.append('subject', params.subject);
  }
  
  searchParams.append('limit', (params.limit || 20).toString());
  searchParams.append('offset', (params.offset || 0).toString());
  
  const response = await fetch(`${BASE_URL}/search.json?${searchParams}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch books');
  }
  
  return response.json();
};

export const getCoverUrl = (coverId: number, size: 'S' | 'M' | 'L' = 'M'): string => {
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
};