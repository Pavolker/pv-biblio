
import React, { useMemo, useState } from 'react';
import type { Book } from './types';
import { BOOKS } from './constants';
import Library from './components/Library';
import BookDetailModal from './components/BookDetailModal';

const App: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Embaralha a lista de livros uma única vez quando o app carrega
  const randomizedBooks = useMemo(() => {
    const a = [...BOOKS];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }, []);

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-gray-100 p-4 sm:p-8">
      <header className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 tracking-tight">
          A Bibliografia de Paulo Volker
        </h1>
        <p className="mt-4 text-lg text-purple-200/80 max-w-2xl mx-auto">
          Explore os livros e mergulhe nas ideias e narrativas.
        </p>
      </header>
      <main>
        <Library books={randomizedBooks} onSelectBook={handleSelectBook} />
      </main>
      {selectedBook && (
        <BookDetailModal book={selectedBook} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default App;
