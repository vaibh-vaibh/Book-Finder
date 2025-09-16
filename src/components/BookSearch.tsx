import React, { useState } from 'react';
import { Search, BookOpen, User, Hash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SearchParams } from '@/types/book';

interface BookSearchProps {
  onSearch: (params: SearchParams) => void;
  isLoading?: boolean;
}

const BookSearch: React.FC<BookSearchProps> = ({ onSearch, isLoading = false }) => {
  const [searchType, setSearchType] = useState<'title' | 'author' | 'subject'>('title');
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    const params: SearchParams = {
      [searchType]: query.trim(),
      limit: 20,
      offset: 0
    };
    
    onSearch(params);
  };

  const searchTypeIcons = {
    title: BookOpen,
    author: User,
    subject: Hash
  };

  const SearchIcon = searchTypeIcons[searchType];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-gradient-card backdrop-blur-sm border border-border rounded-2xl p-6 shadow-search">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Search Type Selector */}
          <div className="flex flex-wrap gap-2 justify-center sm-350:justify-start">
            {(['title', 'author', 'subject'] as const).map((type) => {
              const Icon = searchTypeIcons[type];
              return (
                <Button
                  key={type}
                  type="button"
                  variant={searchType === type ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setSearchType(type)}
                  className={`capitalize transition-all duration-300 hover:scale-105 hover:shadow-md ${
                    searchType === type 
                      ? "bg-primary text-primary-foreground border-primary" 
                      : "bg-secondary/80 text-secondary-foreground border-secondary hover:bg-secondary hover:border-primary hover:text-primary"
                  }`}
                >
                  <Icon className={`w-4 h-4 mr-2 transition-all duration-300 ${
                    searchType === type 
                      ? "text-primary-foreground" 
                      : "text-secondary-foreground group-hover:text-primary"
                  }`} />
                  {type}
                </Button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
              <SearchIcon className="w-5 h-5" />
            </div>
            <Input
              type="text"
              placeholder={`Search by ${searchType}...`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-12 pr-24 h-14 text-lg text-black bg-background/80 backdrop-blur-sm border-2 focus:border-primary focus:bg-search-focus/10 transition-all duration-300"
            />
            <Button
              type="submit"
              disabled={!query.trim() || isLoading}
              className="absolute right-2 top-2 h-10 px-6 bg-gradient-search hover:opacity-90 transition-all duration-200"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookSearch;