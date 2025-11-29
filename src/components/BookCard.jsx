import React from 'react'
import { cn } from '../lib/cn'

export default function BookCard({ book, onBorrow, isBorrowing }) {
  const outOfStock = book.available <= 0
  return (
    <div className={cn('bg-white rounded-lg overflow-hidden card-shadow flex flex-col')}>
      <div className="h-64 w-full relative">
        <img src={book.cover} loading="lazy" alt={book.title} className="object-cover w-full h-full" />
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-xl text-slate-800">{book.title}</h3>
          <p className="text-sm text-slate-500 mt-1">{book.author}</p>
          <p className="text-xs text-slate-400 mt-2">ISBN: {book.isbn}</p>
          <p className={cn('mt-2 text-sm', outOfStock ? 'text-rose-600' : 'text-teal-600') }>
            {outOfStock ? 'Out of stock' : `${book.available} available`}
          </p>
        </div>

        <div className="mt-4">
          <button
            onClick={() => onBorrow(book)}
            disabled={outOfStock || isBorrowing}
            className={cn(
              'w-full flex items-center gap-2 justify-center px-4 py-2 rounded-lg',
              outOfStock ? 'bg-rose-100 text-rose-600 cursor-not-allowed' : 'bg-[#540863] text-white'
            )}
          >
            {outOfStock ? 'Unavailable' : (isBorrowing ? 'Borrowing...' : 'Borrow Book')}
          </button>
        </div>
      </div>
    </div>
  )
}
