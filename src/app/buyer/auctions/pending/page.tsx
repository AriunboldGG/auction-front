"use client"

import { useState, useEffect } from "react";
import { mockAuctions } from "@/data/auctions";
import Header from "@/app/buyer/components/layout/Header";
import Footer from "@/app/buyer/components/layout/Footer";
import CategoryFilter from "@/app/buyer/components/auction/CategoryFilter";
import FilterSection from "@/app/buyer/components/auction/FilterSection";

interface Auction {
  id: number;
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  startingBid: number;
  endTime?: string;
  startTime?: string;
  bidders?: number;
}

interface Category {
  name: string;
  icon: any;
  subcategories?: Category[];
}

export default function PendingAuctions() {
  // Filter auctions that are pending (you can modify this logic)
  const [pendingAuctions, setPendingAuctions] = useState<Auction[]>([]);
  const [filteredAuctions, setFilteredAuctions] = useState<Auction[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<Category | null>(null);
  const [selectedDateFilter, setSelectedDateFilter] = useState('all');
  const [selectedPriceFilter, setSelectedPriceFilter] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 12;

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      const filtered = mockAuctions.filter((auction, index) => index >= 3);
      setPendingAuctions(filtered);
      setFilteredAuctions(filtered);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter auctions based on selected filters
  useEffect(() => {
    let filtered = [...pendingAuctions];

    // Search filtering
    if (searchQuery && searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(auction => 
        auction.title.toLowerCase().includes(query) ||
        auction.description.toLowerCase().includes(query)
      );
    }

    // Category and subcategory filtering
    if (selectedCategory) {
      filtered = filtered.filter(auction => auction.category === selectedCategory.name);
    }

    if (selectedSubcategory) {
      filtered = filtered.filter(auction => auction.subcategory === selectedSubcategory.name);
    }

    // Date filtering
    if (selectedDateFilter !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
      const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
      const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

      filtered = filtered.filter(auction => {
        const auctionDate = new Date(auction.startTime || auction.endTime || new Date());
        switch (selectedDateFilter) {
          case 'today':
            return auctionDate >= today;
          case 'yesterday':
            return auctionDate >= yesterday && auctionDate < today;
          case 'this-week':
            return auctionDate >= thisWeek && auctionDate < today;
          case 'this-month':
            return auctionDate >= thisMonth && auctionDate < today;
          case 'last-month':
            return auctionDate >= lastMonth && auctionDate < thisMonth;
          default:
            return true;
        }
      });
    }

    // Price filtering and sorting
    if (selectedPriceFilter !== 'all') {
      if (selectedPriceFilter === 'range') {
        if (minPrice) {
          filtered = filtered.filter(auction => auction.startingBid >= parseInt(minPrice));
        }
        if (maxPrice) {
          filtered = filtered.filter(auction => auction.startingBid <= parseInt(maxPrice));
        }
      } else {
        // Sort the filtered array
        filtered = [...filtered].sort((a, b) => {
          if (selectedPriceFilter === 'low-to-high') {
            return a.startingBid - b.startingBid;
          } else if (selectedPriceFilter === 'high-to-low') {
            return b.startingBid - a.startingBid;
          }
          return 0;
        });
      }
    }

    setFilteredAuctions(filtered);
    setCurrentPage(1); // Reset to first page when filtering
  }, [pendingAuctions, selectedCategory, selectedSubcategory, selectedDateFilter, selectedPriceFilter, minPrice, maxPrice, searchQuery]);

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
    setSelectedSubcategory(null); // Reset subcategory when category changes
  };

  const handleSubcategorySelect = (subcategory: Category) => {
    setSelectedSubcategory(subcategory);
  };

  const handleDateFilterChange = (value: string) => {
    setSelectedDateFilter(value);
  };

  const handlePriceFilterChange = (value: string) => {
    setSelectedPriceFilter(value);
  };

  const handleMinPriceChange = (value: string) => {
    setMinPrice(value);
  };

  const handleMaxPriceChange = (value: string) => {
    setMaxPrice(value);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  return (
    <main>
      <div className="container mx-auto lg:px-40">
        <Header />
      </div>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */ }
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Хүлээгдэж буй дуудлага худалдаа
          </h1>
        
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 text-lg bg-gray-200 text-gray-800 rounded-full">
              Нийт: { filteredAuctions.length } дуудлага
            </span>
            <span className="px-4 py-2 text-lg border border-gray-300 text-gray-700 rounded-full">
              Удахгүй эхлэх: { filteredAuctions.length }
            </span>
          </div>
        </div>
      </section>

      {/* Category Filter Section */}
      <div className="py-8">
        <CategoryFilter 
          onCategorySelect={handleCategorySelect}
          onSubcategorySelect={handleSubcategorySelect}
          selectedCategory={selectedCategory}
          selectedSubcategory={selectedSubcategory}
        />
      </div>

      {/* Additional Filters Section */}
      <div className="pb-8">
        <FilterSection 
          onDateFilterChange={handleDateFilterChange}
          onPriceFilterChange={handlePriceFilterChange}
          onMinPriceChange={handleMinPriceChange}
          onMaxPriceChange={handleMaxPriceChange}
          onSearchChange={handleSearchChange}
          selectedDateFilter={selectedDateFilter}
          selectedPriceFilter={selectedPriceFilter}
          minPrice={minPrice}
          maxPrice={maxPrice}
          searchQuery={searchQuery}
        />
      </div>

      {/* Auctions Grid */ }
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Filters and Sort */ }
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div className="flex items-center space-x-4">
              <h2
                className="text-2xl font-bold text-gray-900"
              >
                Хүлээгдэж буй дуудлага худалдаанууд
              </h2>
              <div className="h-8 w-px bg-gray-300"/>
              <span className="text-gray-600">{ filteredAuctions.length } үр дүн</span>
            </div>

            <div className="flex items-center space-x-3">
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF4405] focus:border-transparent">
                <option>Бүгд</option>
                <option>Энэ долоо хоног</option>
                <option>Энэ сар</option>
                <option>Дараагийн сар</option>
              </select>
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF4405] focus:border-transparent">
                <option>Эхлэх хугацаа</option>
                <option>Үнэ өсөх</option>
                <option>Үнэ буурах</option>
                <option>Хамгийн шинэ</option>
              </select>
            </div>
          </div>

          {/* Auctions Grid */ }
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            { filteredAuctions.map((auction) => (
              <div key={ auction.id } className="overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-white rounded-lg shadow-md">
                <div
                  className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Зураг</span>
                </div>
                <div className="p-6 pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs border border-[#FF4405] text-[#FF4405] px-2 py-1 rounded-full">
                      Хүлээгдэж буй
                    </span>
                    <span className="text-xs text-gray-500">
                      ID: { auction.id }
                    </span>
                  </div>
                  <h3 className="text-lg line-clamp-2">{ auction.title }</h3>
                  <p className="line-clamp-2">{ auction.description }</p>
                </div>
                <div className="pt-0">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Эхлэх үнэ:</span>
                      <span className="font-bold text-lg text-[#FF4405]">
                        ₮{ (auction.startingBid || 0).toLocaleString() }
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Эхлэх хугацаа:</span>
                      <span className="font-semibold text-gray-900">Удахгүй</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Дуусах хугацаа:</span>
                      <span className="font-semibold text-gray-900">{ auction.endTime || 'Тодорхойгүй' }</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Харагдах:</span>
                      <span className="font-semibold text-gray-900">{ auction.bidders || 0 }</span>
                    </div>
                  </div>

                  {/* Countdown Timer */ }
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <span className="text-sm text-gray-600 block mb-1">Эхлэх хүртэл:</span>
                      <div className="flex justify-center space-x-2">
                        <div className="text-center">
                          <div className="bg-[#FF4405] text-white text-lg font-bold px-2 py-1 rounded">
                            { Math.floor(Math.random() * 24) }
                          </div>
                          <span className="text-xs text-gray-600">Цаг</span>
                        </div>
                        <div className="text-center">
                          <div className="bg-[#FF4405] text-white text-lg font-bold px-2 py-1 rounded">
                            { Math.floor(Math.random() * 60) }
                          </div>
                          <span className="text-xs text-gray-600">Мин</span>
                        </div>
                        <div className="text-center">
                          <div className="bg-[#FF4405] text-white text-lg font-bold px-2 py-1 rounded">
                            { Math.floor(Math.random() * 60) }
                          </div>
                          <span className="text-xs text-gray-600">Сек</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="my-4 h-px bg-gray-200"/>

                  <div className="flex space-x-2">
                    <button
                      className="flex-1 border border-[#FF4405] text-[#FF4405] hover:bg-[#FF4405] hover:text-white px-4 py-2 rounded-md cursor-pointer"
                    >
                      Сануулах
                    </button>
                    <button
                      className="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 cursor-pointer"
                    >
                      Дэлгэрэнгүй
                    </button>
                  </div>
                </div>
              </div>
            )) }
          </div>

          {/* Load More Button */ }
          <div className="text-center mt-12">
            <button
              className="px-8 py-3 border-2 border-[#FF4405] text-[#FF4405] hover:bg-[#FF4405] hover:text-white transition-all duration-200 rounded-md text-lg cursor-pointer"
            >
              Дэлгэрэнгүй үзэх
            </button>
          </div>
        </div>
      </section>


    </div>
    
    {/* Full-width Footer */}
    <Footer />
  </main>
  );
} 