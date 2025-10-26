"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface Transaction {
  id: string
  type: "deposit" | "withdraw" | "pledge" | "refund"
  amount: number
  description: string
  date: string
  status: "completed" | "pending" | "failed"
}

interface WalletContextType {
  walletBalance: number
  transactions: Transaction[]
  updateBalance: (amount: number) => void
  addTransaction: (transaction: Omit<Transaction, "id" | "date">) => void
  resetToDefault: () => void
  deductPledge: (amount: number, auctionId: string) => boolean
  refundPledge: (amount: number, auctionId: string) => void
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

const DEFAULT_BALANCE = 5000000 // Default 5,000,000₮

export function WalletProvider({ children }: { children: ReactNode }) {
  const [walletBalance, setWalletBalance] = useState(DEFAULT_BALANCE)
  const [transactions, setTransactions] = useState<Transaction[]>([])

  // Load wallet data from localStorage on mount
  useEffect(() => {
    const loadWalletData = () => {
      try {
        const storedBalance = localStorage.getItem("walletBalance")
        const storedTransactions = localStorage.getItem("walletTransactions")
        
        if (storedBalance) {
          setWalletBalance(parseFloat(storedBalance))
        }
        
        if (storedTransactions) {
          setTransactions(JSON.parse(storedTransactions))
        }
      } catch (error) {
        console.error("Error loading wallet data from localStorage:", error)
      }
    }

    loadWalletData()
  }, [])

  // Save to localStorage whenever balance or transactions change
  useEffect(() => {
    localStorage.setItem("walletBalance", walletBalance.toString())
  }, [walletBalance])

  useEffect(() => {
    localStorage.setItem("walletTransactions", JSON.stringify(transactions))
  }, [transactions])

  const updateBalance = (amount: number) => {
    setWalletBalance((prev) => prev + amount)
  }

  const addTransaction = (transaction: Omit<Transaction, "id" | "date">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toISOString(),
    }
    setTransactions((prev) => [newTransaction, ...prev])
  }

  const resetToDefault = () => {
    setWalletBalance(DEFAULT_BALANCE)
    setTransactions([])
    localStorage.removeItem("walletBalance")
    localStorage.removeItem("walletTransactions")
  }

  const deductPledge = (amount: number, auctionId: string): boolean => {
    if (walletBalance >= amount) {
      setWalletBalance((prev) => prev - amount)
      addTransaction({
        type: "pledge",
        amount: -amount,
        description: `Барьцаа төлбөр - Дуудлага худалдаа #${auctionId}`,
        status: "completed",
      })
      return true
    }
    return false
  }

  const refundPledge = (amount: number, auctionId: string) => {
    setWalletBalance((prev) => prev + amount)
    addTransaction({
      type: "refund",
      amount: amount,
      description: `Барьцаа буцаалт - Дуудлага худалдаа #${auctionId}`,
      status: "completed",
    })
  }

  return (
    <WalletContext.Provider
      value={{
        walletBalance,
        transactions,
        updateBalance,
        addTransaction,
        resetToDefault,
        deductPledge,
        refundPledge,
      }}
    >
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider")
  }
  return context
}

