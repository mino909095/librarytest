import React from 'react'
import Header from './components/Header'
import BooksGrid from './components/BooksGrid'

export default function App() {
  return (
    <div className="min-h-screen bg-[#F9F8F6] from-amber-50 to-emerald-50/10">
      <Header />
      <BooksGrid />
    </div>
  )
}