import React from 'react'

export default function MyBooks({ borrowed, onReturn, returningId }) {
  return (
    <div className="mt-6 bg-white p-4 rounded-lg card-shadow">
      <h4 className="font-semibold">My Books ({borrowed.length})</h4>
      {borrowed.length === 0 ? (
        <p className="text-sm text-slate-500 mt-2">You haven't borrowed any books yet.</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {borrowed.map(b => (
            <li key={b.id} className="flex items-center justify-between">
              <div>
                <div className="font-medium">{b.title}</div>
                <div className="text-xs text-slate-500">{b.author}</div>
              </div>
              <div>
                <button
                  onClick={() => onReturn(b)}
                  disabled={returningId === b.id}
                  className="px-3 py-1 rounded bg-[#540863] text-[#fff]"
                >{returningId === b.id ? 'Returning...' : 'Return'}</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
