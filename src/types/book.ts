export interface Book {
  key: string;
  title: string;
  author_key?: string[];
  author_name?: string[];
  first_publish_year?: number;
  edition_count?: number;
  has_fulltext?: boolean;
  language?: string[];
  public_scan_b?: boolean;
  ebook_access?: string;
  isbn?: string[];
  cover_i?: number;
  subject?: string[];
  publisher?: string[];
  number_of_pages_median?: number;
}

export interface SearchResponse {
  docs: Book[];
  numFound: number;
  start: number;
  numFoundExact?: boolean;
  num_found?: number;
  documentation_url?: string;
  q?: string;
  offset?: number | null;
}

export interface SearchParams {
  title?: string;
  author?: string;
  subject?: string;
  limit?: number;
  offset?: number;
}