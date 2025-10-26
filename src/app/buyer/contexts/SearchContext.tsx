"use client"

import React, { createContext, useContext, useState, ReactNode } from "react"

interface SearchContextType {
  searchQuery: string
  selectedCategory: string | null
  updateSearchQuery: (query: string) => void
  updateSelectedCategory: (category: string | null) => void
  clearSearch: () => void
}

const SearchContext = createContext<SearchContextType | undefined>(undefined)

export function SearchProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const updateSearchQuery = (query: string) => {
    setSearchQuery(query)
  }

  const updateSelectedCategory = (category: string | null) => {
    setSelectedCategory(category)
  }

  const clearSearch = () => {
    setSearchQuery("")
    setSelectedCategory(null)
  }

  return (
    <SearchContext.Provider
      value={{
        searchQuery,
        selectedCategory,
        updateSearchQuery,
        updateSelectedCategory,
        clearSearch,
      }}
    >
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (context === undefined) {
    throw new Error("useSearch must be used within a SearchProvider")
  }
  return context
}

