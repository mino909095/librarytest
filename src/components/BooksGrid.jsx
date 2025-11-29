import React, { useState, useMemo } from 'react'
import BookCard from './BookCard'
import MyBooks from './MyBooks'
import { useBooks, useBorrowBook, useReturnBook } from '../hooks/useBooks'

function isValidISBN(s) {
 
  const cleaned = (s || '').replace(/[^0-9xX]/g, '')
  return cleaned.length >= 10 && cleaned.length <= 13
}

export default function BooksGrid({ userId = 'user-1' }) {
  const [searchBy, setSearchBy] = useState('title')
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  const { data: books = [], isLoading } = useBooks(input, searchBy)
  const borrowMutation = useBorrowBook()
  const returnMutation = useReturnBook()

  const [borrowed, setBorrowed] = useState([])

  const onSearch = () => {
    const trimmed = (input || '').trim()
    if (!trimmed) { setError('Please enter a search term.'); return }
    if (searchBy === 'isbn' && !isValidISBN(trimmed)) { setError('Invalid ISBN. Use digits only or X.'); return }
    setError('')
  }

  const handleBorrow = (book) => {
    if (!book || book.available <= 0) return
  
    if (borrowed.find(b => b.id === book.id)) {
      setError('You already borrowed this book.')
      return
    }
    setError('')
    borrowMutation.mutate({ bookId: book.id, userId }, {
      onSuccess: (serverBook) => {
        setBorrowed(prev => [...prev, { id: serverBook.id, title: serverBook.title, author: serverBook.author }])
      },
      onError: (err) => setError(err.message || 'Failed to borrow')
    })
  }

  const handleReturn = (book) => {
    setError('')
    returnMutation.mutate({ bookId: book.id, userId }, {
      onSuccess: () => {
        setBorrowed(prev => prev.filter(b => b.id !== book.id))
      },
      onError: (err) => setError(err.message || 'Failed to return')
    })
  }


  const filtered = useMemo(() => books, [books])

  return (
    <section className="max-w-7xl mx-auto p-6">
   <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
  <select
    value={searchBy}
    onChange={(e) => setSearchBy(e.target.value)}
    className="border rounded-lg px-3 py-2 bg-white text-sm w-full sm:w-auto"
  >
    <option value="title">Title</option>
    <option value="author">Author</option>
    <option value="isbn">ISBN</option>
  </select>

  <input
    value={input}
    onChange={(e) => setInput(e.target.value)}
    placeholder={`Search by ${searchBy}...`}
    className="border rounded-lg px-4 py-2 w-full sm:w-96"
    onKeyDown={(e) => { if (e.key === 'Enter') onSearch() }}
  />

  <button
    onClick={onSearch}
    className="bg-[#540863] text-white px-4 py-2 rounded-lg w-full sm:w-auto"
  >
    Search
  </button>

  <div className="ml-0 sm:ml-auto w-full sm:w-auto">
    <button className="border px-4 py-2 rounded-lg bg-white w-full sm:w-auto">
      My Books ({borrowed.length})
    </button>
  </div>
</div>

      {error && <div className="text-rose-600 mb-4">{error}</div>}

      {isLoading ? (
        <div>Loading books...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map(book => (
            <BookCard
              key={book.id}
              book={book}
              isBorrowing={borrowMutation.isLoading}
              onBorrow={() => handleBorrow(book)}
            />
          ))}
        </div>
      )}

      <MyBooks borrowed={borrowed} onReturn={handleReturn} returningId={returnMutation.isLoading ? (returnMutation.variables?.bookId) : null} />
    </section>
  )
}