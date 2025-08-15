import React from 'react';

const Header = () => (
  <header className="bg-[#265b4e] text-white shadow-lg">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center">
          <h1 data-testid="header" className="text-2xl font-bold tracking-tight">
            Solace Advocates
          </h1>
        </div>
        <div className="text-sm text-green-100">
          Find the right advocate for your needs
        </div>
      </div>
    </div>
  </header>
);

export default Header;
