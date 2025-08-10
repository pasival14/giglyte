import React, { useState, useEffect, useRef } from 'react';
import type { FilterState } from '../types/gig';

interface FiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  categories: string[];
  isFiltering?: boolean;
}

const Filters: React.FC<FiltersProps> = ({ filters, onFiltersChange, categories, isFiltering = false }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(filters.search);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync local search value with filters
  useEffect(() => {
    setSearchValue(filters.search);
  }, [filters.search]);



  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (search: string) => {
    setSearchValue(search);
  };

  const handleCategoryChange = (category: string) => {
    onFiltersChange({ ...filters, category });
    setIsDropdownOpen(false);
  };

  const clearFilters = () => {
    onFiltersChange({ search: '', category: '' });
    setSearchValue('');
  };

  const selectedCategory = categories.find(cat => cat === filters.category);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
              <div className="flex flex-col xl:flex-row gap-4">
          {/* Enhanced Search */}
          <div className="flex-1">
          <div className="relative">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => handleSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onFiltersChange({ ...filters, search: searchValue });
                }
              }}
              placeholder="Search for gigs, categories, or skills... (Press Enter to search)"
              disabled={isFiltering}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 text-lg placeholder-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
            {isFiltering ? (
              <div className="absolute left-4 top-4 animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
            ) : (
              <svg className="absolute left-4 top-4 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
            {searchValue && (
              <>
                <button 
                  onClick={() => onFiltersChange({ ...filters, search: searchValue })}
                  className="absolute right-12 top-3 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  title="Search"
                >
                  <svg className="w-5 h-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
                <button 
                  onClick={() => handleSearchChange('')}
                  className="absolute right-3 top-3 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                  title="Clear search"
                >
                  <svg className="w-5 h-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>

                  {/* Enhanced Category Dropdown */}
          <div className="xl:w-56 relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            disabled={isFiltering}
            className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 text-lg text-left bg-white hover:bg-gray-50 flex items-center justify-between disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <span className={selectedCategory ? 'text-gray-900' : 'text-gray-500'}>
              {selectedCategory || 'All Categories'}
            </span>
            <svg 
              className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto">
              <div className="p-2">
                <button
                  onClick={() => handleCategoryChange('')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 hover:bg-gray-50 ${
                    !selectedCategory ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">🏠</span>
                    <span>All Categories</span>
                  </div>
                </button>
                
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 hover:bg-gray-50 ${
                      selectedCategory === category ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">
                        {category === 'Design' ? '🎨' : 
                         category === 'Development' ? '💻' : 
                         category === 'Marketing' ? '📢' : 
                         category === 'Writing' ? '✍️' : 
                         category === 'Video' ? '🎥' : '💼'}
                      </span>
                      <span>{category}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Enhanced Clear Filters */}
        {(filters.search || filters.category) && (
          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-4 px-6 rounded-xl transition-colors duration-200 text-lg flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              <span>Clear Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Active Filters Display */}
      {(filters.search || filters.category) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {filters.search && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              Search: "{filters.search}"
              <button
                onClick={() => {
                  handleSearchChange('');
                  onFiltersChange({ ...filters, search: '' });
                }}
                className="ml-2 hover:bg-blue-200 rounded-full p-1 transition-colors duration-200"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </span>
          )}
          {filters.category && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              Category: {filters.category}
              <button
                onClick={() => handleCategoryChange('')}
                className="ml-2 hover:bg-green-200 rounded-full p-1 transition-colors duration-200"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Filters; 