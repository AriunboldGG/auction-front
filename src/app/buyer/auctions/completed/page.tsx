"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/buyer/components/layout/Header";
import Footer from "@/app/buyer/components/layout/Footer";
import CategoryFilter from "@/app/buyer/components/auction/CategoryFilter";
import FilterSection from "@/app/buyer/components/auction/FilterSection";

export default function CompletedAuctionsPage() {
  const [completedAuctions, setCompletedAuctions] = useState([]);
  const [filteredAuctions, setFilteredAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [selectedDateFilter, setSelectedDateFilter] = useState('all');
  const [selectedPriceFilter, setSelectedPriceFilter] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 12;

  // Mock data for completed auctions
  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setCompletedAuctions([
        {
          id: 1,
          title: "Toyota Land Cruiser 2020",
          finalPrice: 52000000,
          startingPrice: 40000000,
          endDate: "2024-01-15",
          bidders: 15,
          image: "",
          category: "АВТОМАШИН",
          location: "Улаанбаатар",
          winner: "Бат-Эрдэнэ",
          isCompleted: true
        },
        {
          id: 2,
          title: "iPhone 15 Pro Max 256GB",
          finalPrice: 3200000,
          startingPrice: 2500000,
          endDate: "2024-01-14",
          bidders: 12,
          image: "/images/completed-section.png",
          category: "ГАР УТАС & ТАБЛЕТ",
          location: "Улаанбаатар",
          winner: "Сүхээ",
          isCompleted: true
        },
        {
          id: 3,
          title: "MacBook Pro M3 14-inch",
          finalPrice: 9500000,
          startingPrice: 8000000,
          endDate: "2024-01-13",
          bidders: 18,
          image: "/images/completed-section.png",
          category: "КОМПЬЮТЕР",
          location: "Улаанбаатар",
          winner: "Төгс",
          isCompleted: true
        },
        {
          id: 4,
          title: "Diamond Ring 2.5 Carat",
          finalPrice: 13800000,
          startingPrice: 12000000,
          endDate: "2024-01-12",
          bidders: 8,
          image: "/images/completed-section.png",
          category: "ҮНЭТ ЭДЛЭЛ",
          location: "Улаанбаатар",
          winner: "Алтанцэцэг",
          isCompleted: true
        },
        {
          id: 5,
          title: "Samsung 65\" QLED TV",
          finalPrice: 3800000,
          startingPrice: 3000000,
          endDate: "2024-01-11",
          bidders: 11,
          image: "/images/completed-section.png",
          category: "ЦАХИЛГААН БАРАА",
          location: "Улаанбаатар",
          winner: "Болд",
          isCompleted: true
        },
        {
          id: 6,
          title: "Mercedes-Benz S-Class 2021",
          finalPrice: 72000000,
          startingPrice: 65000000,
          endDate: "2024-01-10",
          bidders: 22,
          image: "/images/completed-section.png",
          category: "АВТОМАШИН",
          location: "Улаанбаатар",
          winner: "Мөнх-Эрдэнэ",
          isCompleted: true
        }
      ]);
      setFilteredAuctions([
        {
          id: 1,
          title: "Toyota Land Cruiser 2020",
          finalPrice: 52000000,
          startingPrice: 40000000,
          endDate: "2024-01-15",
          bidders: 15,
          image: "",
          category: "АВТОМАШИН",
          location: "Улаанбаатар",
          winner: "Бат-Эрдэнэ",
          isCompleted: true
        },
        {
          id: 2,
          title: "iPhone 15 Pro Max 256GB",
          finalPrice: 3200000,
          startingPrice: 2500000,
          endDate: "2024-01-14",
          bidders: 12,
          image: "/images/completed-section.png",
          category: "ГАР УТАС & ТАБЛЕТ",
          location: "Улаанбаатар",
          winner: "Сүхээ",
          isCompleted: true
        },
        {
          id: 3,
          title: "MacBook Pro M3 14-inch",
          finalPrice: 9500000,
          startingPrice: 8000000,
          endDate: "2024-01-13",
          bidders: 18,
          image: "/images/completed-section.png",
          category: "КОМПЬЮТЕР",
          location: "Улаанбаатар",
          winner: "Төгс",
          isCompleted: true
        },
        {
          id: 4,
          title: "Diamond Ring 2.5 Carat",
          finalPrice: 13800000,
          startingPrice: 12000000,
          endDate: "2024-01-12",
          bidders: 8,
          image: "/images/completed-section.png",
          category: "ҮНЭТ ЭДЛЭЛ",
          location: "Улаанбаатар",
          winner: "Алтанцэцэг",
          isCompleted: true
        },
        {
          id: 5,
          title: "Samsung 65\" QLED TV",
          finalPrice: 3800000,
          startingPrice: 3000000,
          endDate: "2024-01-11",
          bidders: 11,
          image: "/images/completed-section.png",
          category: "ЦАХИЛГААН БАРАА",
          location: "Улаанбаатар",
          winner: "Болд",
          isCompleted: true
        },
        {
          id: 6,
          title: "Mercedes-Benz S-Class 2021",
          finalPrice: 72000000,
          startingPrice: 65000000,
          endDate: "2024-01-10",
          bidders: 22,
          image: "/images/completed-section.png",
          category: "АВТОМАШИН",
          location: "Улаанбаатар",
          winner: "Мөнх-Эрдэнэ",
          isCompleted: true
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter auctions based on selected filters
  useEffect(() => {
    let filtered = [...completedAuctions];

    // Search filtering
    if (searchQuery && searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(auction => 
        auction.title.toLowerCase().includes(query) ||
        auction.category.toLowerCase().includes(query) ||
        auction.winner.toLowerCase().includes(query)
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
        const auctionDate = new Date(auction.endDate);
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
          filtered = filtered.filter(auction => auction.finalPrice >= parseInt(minPrice));
        }
        if (maxPrice) {
          filtered = filtered.filter(auction => auction.finalPrice <= parseInt(maxPrice));
        }
      } else {
        // Sort the filtered array
        filtered = [...filtered].sort((a, b) => {
          if (selectedPriceFilter === 'low-to-high') {
            return a.finalPrice - b.finalPrice;
          } else if (selectedPriceFilter === 'high-to-low') {
            return b.finalPrice - a.finalPrice;
          }
          return 0;
        });
      }
    }

    setFilteredAuctions(filtered);
    setCurrentPage(1); // Reset to first page when filtering
  }, [completedAuctions, selectedCategory, selectedSubcategory, selectedDateFilter, selectedPriceFilter, minPrice, maxPrice, searchQuery]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedSubcategory(null); // Reset subcategory when category changes
  };

  const handleSubcategorySelect = (subcategory) => {
    setSelectedSubcategory(subcategory);
  };

  const handleDateFilterChange = (value) => {
    setSelectedDateFilter(value);
  };

  const handlePriceFilterChange = (value) => {
    setSelectedPriceFilter(value);
  };

  const handleMinPriceChange = (value) => {
    setMinPrice(value);
  };

  const handleMaxPriceChange = (value) => {
    setMaxPrice(value);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('mn-MN').format(price);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('mn-MN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Уншиж байна...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main>
      <div className="container mx-auto lg:px-40">
        <Header />
      </div>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-1 h-8 bg-green-500 rounded-full"></div>
              <h1 
                className="text-2xl sm:text-3xl font-bold text-gray-900 uppercase font-tt-firs-neue-variable"
              >
                ДУУССАН ДУУДЛАГА ХУДАЛДАА
              </h1>
            </div>
           
          </div>
          <p className="text-gray-600 mt-2">
            Нийт {filteredAuctions.length} дуудлага худалдаа дууссан
          </p>
        </div>
      </div>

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

      {/* Completed Auctions Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAuctions.map((auction) => (
            <div key={auction.id} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Completed Badge */}
              <div className="relative">
                <div className="absolute top-3 left-3 z-10">
                  <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center space-x-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>ДУУССАН</span>
                  </div>
                </div>
                
                {/* End Date */}
                <div className="absolute top-3 right-3 z-10">
                  <div className="bg-gray-800 text-white px-3 py-1 rounded-full text-sm font-bold">
                    📅 {formatDate(auction.endDate)}
                  </div>
                </div>

                {/* Image */}
                <div className="h-48 bg-gray-200 relative">
                  <Image
                    src={auction.image}
                    alt={auction.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category */}
                <div className="mb-3">
                  <span className="inline-block bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {auction.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                  {auction.title}
                </h3>

                {/* Location */}
                <div className="flex items-center text-gray-600 text-sm mb-4">
                  <Image src="/svg/header/main-logo.svg" alt="Location" width={16} height={16} className="w-4 h-4 mr-2" />
                  {auction.location}
                </div>

                {/* Auction Results */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Эцсийн үнэ:</span>
                    <span className="text-xl font-bold text-green-600">
                      ₮{formatPrice(auction.finalPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Эхлэх үнэ:</span>
                    <span className="text-gray-900 font-medium">
                      ₮{formatPrice(auction.startingPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Оролцсон:</span>
                    <span className="text-blue-600 font-medium">
                      {auction.bidders} хүн
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">Ялагч:</span>
                    <span className="text-purple-600 font-medium">
                      {auction.winner}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <Link href={`/auctions/completed/${auction.id}`} target="_blank" rel="noopener noreferrer">
                    <Button className="flex-1 bg-green-500 hover:bg-green-600 text-white">
                      📊 Дэлгэрэнгүй
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8 py-3 font-tt-firs-neue-variable font-medium text-base leading-6 text-gray-600 hover:bg-gray-50">
            Дэлгэрэнгүй үзэх
          </Button>
        </div>
      </div>
    </div>
    
    {/* Full-width Footer */}
    <Footer />
  </main>
  );
}
