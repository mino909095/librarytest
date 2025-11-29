import book1 from "../assets/images/book1.jpg"
import book2 from "../assets/images/book2.jpg"
import book3 from "../assets/images/book3.jpg"
import book4 from "../assets/images/book4.jpg"
import book5 from "../assets/images/book5.jpg"
import book6 from "../assets/images/book6.jpg"
import book7 from "../assets/images/book7.jpg"
const Bookdata = [
  { 
    id: '1',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    isbn: '9780547928227',
    available: 5,
    cover: 'https://upload.wikimedia.org/wikipedia/en/4/4a/TheHobbit_FirstEdition.jpg'
  },
  { 
    id: '2',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    isbn: '9780061122415',
    available: 2,
    cover: book1
  },
  { 
    id: '3',
    title: 'Atomic Habits',
    author: 'James Clear',
    isbn: '9780735211292',
    available: 4,
    cover: book2
  },
  { 
    id: '4',
    title: 'The Power of Now',
    author: 'Eckhart Tolle',
    isbn: '9781577314806',
    available: 1,
    cover: book3
  },
  { 
    id: '5',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    isbn: '9780316769488',
    available: 3,
    cover: book4
  },
  { 
    id: '6',
    title: 'The Lord of the Rings',
    author: 'J.R.R. Tolkien',
    isbn: '9780618640157',
    available: 0,
    cover: book5
  },
  { 
    id: '7',
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    isbn: '9780439708180',
    available: 6,
    cover: book6
  },
  { 
    id: '8',
    title: 'The Da Vinci Code',
    author: 'Dan Brown',
    isbn: '9780307474278',
    available: 2,
    cover: 'https://upload.wikimedia.org/wikipedia/en/6/6b/DaVinciCode.jpg'
  },
  { 
    id: '9',
    title: 'The Little Prince',
    author: 'Antoine de Saint-Exupéry',
    isbn: '9780156013987',
    available: 7,
    cover: 'https://upload.wikimedia.org/wikipedia/en/0/05/Littleprince.JPG'
  },
  { 
    id: '10',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    isbn: '9780062316097',
    available: 3,
    cover: book7}
];

//محاكاة سيرفر افتراضيا
function simulateNetwork(result, delay = 300) {
  return new Promise((resolve) => setTimeout(() => resolve(result), delay))
}

export function fetchBooks({ query = '', by = 'title' } = {}) {
  const q = (query || '').toString().trim().toLowerCase()
  let filtered = Bookdata.slice()
  if (q) {
    if (by === 'title') filtered = filtered.filter(b => b.title.toLowerCase().includes(q))
    else if (by === 'author') filtered = filtered.filter(b => b.author.toLowerCase().includes(q))
    else if (by === 'isbn') filtered = filtered.filter(b => b.isbn.replace(/[^0-9xX]/g, '').includes(q.replace(/[^0-9xX]/g, '')))
  }
  return simulateNetwork(filtered, 400)
}

export function borrowBookOnServer(bookId, userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const book = Bookdata.find(b => b.id === bookId)
      if (!book) return reject(new Error('Book not found'))
      if (book.available <= 0) return reject(new Error('Out of stock'))
      book.available = Math.max(0, book.available - 1)
      resolve({ ...book })
    }, 300)
  })
}

export function returnBookOnServer(bookId, userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const book = Bookdata.find(b => b.id === bookId)
      if (!book) return reject(new Error('Book not found'))
     
      book.available = (book.available || 0) + 1
      resolve({ ...book })
    }, 300)
  })
}