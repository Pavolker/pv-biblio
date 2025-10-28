
import React, { useEffect, useRef, useState } from 'react';
import type { Book, Slide } from '../types';

interface BookDetailModalProps {
  book: Book;
  onClose: () => void;
}

interface SlideSectionProps {
  children: React.ReactNode;
}

const SlideSection: React.FC<SlideSectionProps> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: '0px 0px -100px 0px', // Trigger when the element is 100px from the bottom
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {children}
    </div>
  );
};


const BookDetailModal: React.FC<BookDetailModalProps> = ({ book, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center" 
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
        onClick={onClose}
      ></div>

      <div className="relative w-full max-w-4xl max-h-[85vh] bg-gray-800 rounded-lg shadow-2xl shadow-purple-900/50 overflow-y-auto scroll-smooth">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <article>
          <section className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1">
                <img
                  src={book.coverUrl}
                  alt={`${book.title} cover`}
                  className="w-full aspect-[3/4] object-cover rounded-lg shadow-xl shadow-black/40"
                />
              </div>
              <div className="md:col-span-2 text-white">
                <h1 className="text-3xl md:text-4xl font-serif font-bold">{book.title}</h1>
                <h2 className="text-lg md:text-xl text-purple-300 mt-1">{book.author}</h2>
                {book.publishDate && (
                  <p className="mt-1 text-gray-400 text-sm">Publicado: {book.publishDate}</p>
                )}
                <p className="mt-4 text-gray-200 text-base md:text-lg leading-relaxed">{book.synopsis}</p>
                {book.url && (
                  <a
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center rounded-md bg-purple-600 text-white px-4 py-2 text-sm font-medium shadow hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    aria-label={`Visitar o site de ${book.title}`}
                  >
                    Visitar o Site
                  </a>
                )}
              </div>
            </div>
          </section>

          {book.slides.length > 0 && (
            <div className="px-6 md:px-8 pb-8 md:pb-12 space-y-12">
              <hr className="border-gray-700/60" />
              {book.slides.map((slide, index) => (
                <SlideSection key={index}>
                  <section className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">{slide.title}</h3>
                    {slide.imageUrl && (
                      <img src={slide.imageUrl} alt={slide.title} className="w-full h-auto rounded-lg shadow-lg object-cover max-h-96 my-6" />
                    )}
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed whitespace-pre-line">{slide.content}</p>
                  </section>
                </SlideSection>
              ))}
            </div>
          )}
        </article>
      </div>
    </div>
  );
};

export default BookDetailModal;
