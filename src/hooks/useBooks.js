import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchBooks, borrowBookOnServer, returnBookOnServer } from '../api/books'

export function useBooks(query, by) {
  return useQuery({
    queryKey: ['books', { query, by }],
    queryFn: () => fetchBooks({ query, by }),
    staleTime: 1000 * 30,
  })
}

export function useBorrowBook() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: ({ bookId, userId }) => borrowBookOnServer(bookId, userId),

    onMutate: async ({ bookId }) => {
      await qc.cancelQueries({ queryKey: ['books'] })
      const previous = qc.getQueriesData({ queryKey: ['books'] })
      qc.setQueriesData({ queryKey: ['books'] }, (old) => {
        if (!old) return old
   
        if (Array.isArray(old)) {
          return old.map(b => b.id === bookId ? { ...b, available: Math.max(0, (b.available || 0) - 1) } : b)
        }
   
        return old
      })

     
      return { previous }
    },

    onError: (err, variables, context) => {
 
      if (context?.previous) {
        context.previous.forEach(([key, data]) => {
          qc.setQueryData(key, data)
        })
      }
    },

    onSettled: () => {
    
      qc.invalidateQueries({ queryKey: ['books'] })
    }
  })
}

export function useReturnBook() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: ({ bookId, userId }) => returnBookOnServer(bookId, userId),

    onMutate: async ({ bookId }) => {
      await qc.cancelQueries({ queryKey: ['books'] })
      const previous = qc.getQueriesData({ queryKey: ['books'] })

      qc.setQueriesData({ queryKey: ['books'] }, (old) => {
        if (!old) return old
        if (Array.isArray(old)) {
          return old.map(b => b.id === bookId ? { ...b, available: (b.available || 0) + 1 } : b)
        }
        return old
      })

      return { previous }
    },

    onError: (err, variables, context) => {
      if (context?.previous) {
        context.previous.forEach(([key, data]) => qc.setQueryData(key, data))
      }
    },

    onSettled: () => qc.invalidateQueries({ queryKey: ['books'] })
  })
}
