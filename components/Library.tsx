import React from 'react';
import type { Book } from '../types';
import BookCover from './BookCover';

interface LibraryProps {
  books: Book[];
  onSelectBook: (book: Book) => void;
}

// FIX: Re-implemented `chunk` with a standard for-loop. The previous implementation using `Array.from` had type inference issues, causing `book` to be of type `unknown`.
const chunk = <T,>(arr: T[], size: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

const Library: React.FC<LibraryProps> = ({ books, onSelectBook }) => {
  const shelves = chunk(books, 5);

  return (
    <div className="space-y-16">
      {shelves.map((shelf, shelfIndex) => (
        <div key={shelfIndex} className="relative">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10 justify-items-center">
            {shelf.map((book) => (
              <BookCover key={book.id} book={book} onSelect={() => onSelectBook(book)} />
            ))}
          </div>
          {/* Bookshelf visual */}
          <div className="absolute bottom-[-1.5rem] left-0 right-0 h-4 bg-gray-800/50 rounded-md shadow-lg border-t-2 border-gray-700/60 perspective-1000">
             <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Library;