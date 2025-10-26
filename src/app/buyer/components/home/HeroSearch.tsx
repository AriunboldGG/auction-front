"use client"

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useSearch } from "@/app/buyer/contexts/SearchContext";
import { useState, useEffect } from "react";

export default function HeroSearch() {
  const { searchQuery, updateSearchQuery } = useSearch();
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  // Sync local state with context state
  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    setLocalSearchQuery(value);
    updateSearchQuery(value);
  };

  const handleSearch = () => {
    // Search functionality is handled by the context
    console.log('Searching for:', localSearchQuery);
  };
  return (
    <section className="relative overflow-hidden py-12 sm:py-16 md:py-20 lg:py-28">
      {/* Background with SVG pattern */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="max-w-7xl mx-auto w-full px-3 sm:px-4 md:px-6 lg:px-8">
          <Image 
            src="/svg/search-background.svg" 
            alt="Search Background Pattern" 
            width={1200}
            height={320}
            className="opacity-100 w-full object-cover rounded-xl sm:rounded-2xl h-[180px] sm:h-[200px] md:h-[320px]"
          />
        </div>
      </div>
      
      {/* Content */}
      <div className="relative max-w-7xl mx-auto text-center px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Main Heading */}
        <div className="mb-4 sm:mb-6">
          <h1 
            className="text-white mb-2 sm:mb-4 md:mb-6 leading-tight font-bold uppercase font-tt-firs-neue-variable"
          >
            <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl">
              ХҮССЭН БҮХНЭЭ ДУУДЛАГА
            </span>
          </h1>
          <h2 
            className="text-white leading-tight font-bold uppercase font-tt-firs-neue-variable"
          >
            <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl">
              ХУДАЛДААНААС
            </span>
          </h2>
        </div>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto">
          {/* Mobile Layout - Search Input Only */}
          <div className="sm:hidden px-2">
            <div className="w-full">
              <div className="bg-white rounded-full shadow-lg flex items-center px-4 py-3">
                <input
                  type="text"
                  placeholder="Барааны нэрээр хайх ..."
                  value={localSearchQuery}
                  onChange={handleSearchInputChange}
                  className="w-full text-gray-700 placeholder-gray-400 focus:outline-none text-sm font-tt-firs-neue-variable font-medium"
                />
              </div>
            </div>
          </div>

          {/* Desktop Layout - Side by Side */}
          <div className="hidden sm:flex items-center justify-center px-2">
            {/* Search Container */}
            <div className="flex-1 max-w-3xl">
              <div className="bg-white rounded-full shadow-lg flex items-center px-4 sm:px-5 md:px-6 py-3 md:py-4">
                <input
                  type="text"
                  placeholder="Барааны нэрээр хайх ..."
                  value={localSearchQuery}
                  onChange={handleSearchInputChange}
                  className="w-full text-gray-700 placeholder-gray-400 focus:outline-none text-sm md:text-base lg:text-lg font-tt-firs-neue-variable font-medium"
                />
              </div>
            </div>
            
            {/* Search Button */}
            <div className="ml-4">
              <Button 
                onClick={handleSearch}
                className="rounded-full shadow-lg flex items-center justify-center font-tt-firs-neue-variable font-bold"
                style={{ 
                  width: '56px', 
                  height: '56px',
                  backgroundColor: '#FF4405'
                }}
              >
                <Image 
                  src="/svg/search.svg" 
                  alt="Search" 
                  width={21}
                  height={21}
                  className="w-[21px] h-[21px]"
                />
              </Button>
            </div>
          </div>
        </div>

       
      </div>
    </section>
  );
} 