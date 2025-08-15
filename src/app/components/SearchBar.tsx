"use client";

import React, { useState, useCallback } from 'react';
import { debounce } from 'lodash';
import { Advocate } from '../../types/advocate';

interface SearchBarProps {
  onResultsChange: (advocates: Advocate[]) => void;
  onLoadingChange: (isLoading: boolean) => void;
  onSearchTermChange: (searchTerm: string) => void;
}

const SearchBar = ({ onResultsChange, onLoadingChange, onSearchTermChange }: SearchBarProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  const debouncedSearch = useCallback(
    debounce(async (term: string) => {
      onSearchTermChange(term);
      onLoadingChange(true);

      try {
        const url = term ? `/api/advocates?search=${encodeURIComponent(term)}` : '/api/advocates';
        const response = await fetch(url);
        const result = await response.json();
        onResultsChange(result.data);
      } catch (error) {
        console.error('Error fetching advocates:', error);
        onResultsChange([]);
      } finally {
        onLoadingChange(false);
      }
    }, 300),
    [onResultsChange, onLoadingChange, onSearchTermChange],
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setSearchTerm(value);
    debouncedSearch(value);
  };

  const handleReset = () => {
    setSearchTerm('');
    onSearchTermChange('');
    onResultsChange([]);
  };

  return (
    <div data-testid="search-bar" className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-md">
      <div className="flex items-center gap-4">
        <label htmlFor="search-input" className="text-lg font-semibold text-gray-700">
          Search Advocates
        </label>
        {searchTerm && (
          <span className="text-sm text-gray-500">
            Searching for:
            {' '}
            <span className="font-medium">{searchTerm}</span>
          </span>
        )}
      </div>

      <div className="flex gap-3">
        <input
          id="search-input"
          type="text"
          placeholder="Search by name, city, degree, specialties..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          onClick={handleReset}
          className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
