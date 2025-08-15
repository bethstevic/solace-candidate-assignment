"use client";

import React, { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import SearchTable from './components/SearchTable';
import { Advocate } from '../types/advocate';

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <SearchBar
            onResultsChange={setAdvocates}
            onLoadingChange={setIsLoading}
            onSearchTermChange={setSearchTerm}
          />
          <SearchTable
            advocates={advocates}
            isLoading={isLoading}
            searchTerm={searchTerm}
          />
        </div>
      </main>
    </div>
  );
}
