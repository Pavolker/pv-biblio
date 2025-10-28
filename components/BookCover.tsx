
import React from 'react';
import type { Book } from '../types';

interface BookCoverProps {
  book: Book;
  onSelect: () => void;
}

const BookCover: React.FC<BookCoverProps> = ({ book, onSelect }) => {
  return (
    <div 
      className="group relative w-full max-w-[200px] cursor-pointer transform transition-all duration-300 hover:-translate-y-4 hover:scale-105 focus-within:-translate-y-4 focus-within:scale-105"
      onClick={onSelect}
      onKeyPress={(e) => e.key === 'Enter' && onSelect()}
      tabIndex={0}
      aria-label={`Open details for ${book.title}`}
    >
      <img
        src={book.coverUrl}
        alt={`Cover of ${book.title}`}
        className="w-full aspect-[2/3] object-cover rounded-lg shadow-2xl shadow-black/50 transition-all duration-300 group-hover:shadow-purple-500/40"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex flex-col justify-end p-4">
        <h3 className="text-white font-bold text-lg leading-tight font-serif drop-shadow-md">{book.title}</h3>
        <p className="text-purple-300/90 text-sm mt-1">{book.author}</p>
      </div>
       <div className="absolute -bottom-1 left-1 right-1 h-2 bg-gray-200/80 blur-sm rounded-b-full opacity-50 group-hover:opacity-100 transition-opacity duration-300 transform -skew-x-12"></div>
    </div>
  );
};

export default BookCover;
