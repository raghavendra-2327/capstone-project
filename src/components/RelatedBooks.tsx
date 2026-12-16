import { useNavigate } from 'react-router-dom';
import type { Book } from '../types';
import StarRating from './StarRating';

interface RelatedBooksProps {
  currentBook: Book;
  allBooks: Book[];
}

export default function RelatedBooks({ currentBook, allBooks }: RelatedBooksProps) {
  const navigate = useNavigate();

  const related = allBooks
    .filter(
      (b) =>
        b.id !== currentBook.id &&
        (b.categoryId === currentBook.categoryId ||
          b.genres.some((g) => currentBook.genres.includes(g)))
    )
    .slice(0, 6);

  if (related.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-primary font-bold text-base mb-4 flex items-center gap-2">
        <span className="inline-block w-1 h-4 rounded-full" style={{ background: 'var(--bw-accent)' }} />
        Related Books
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {related.map((book) => (
          <button
            key={book.id}
            onClick={() => navigate(`/book/${book.id}`)}
            className="group flex flex-col text-left rounded-xl p-2 transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--bw-bg-surface)] hover:shadow-[var(--bw-shadow-md)]"
          >
            {/* Mini cover */}
            <div
              className="w-full aspect-[2/3] rounded-lg overflow-hidden mb-2.5 flex items-center justify-center p-2 text-center"
              style={{
                backgroundColor: book.coverColor,
                color: book.coverTextColor,
                backgroundImage:
                  'linear-gradient(90deg, rgba(0,0,0,0.28) 0, rgba(0,0,0,0.08) 5px, rgba(255,255,255,0.10) 7px, transparent 12px), linear-gradient(180deg, rgba(255,255,255,0.08), rgba(0,0,0,0.18))',
                boxShadow: 'var(--bw-shadow-md)',
              }}
            >
              <div>
                <p className="font-bold text-[10px] leading-snug uppercase tracking-widest line-clamp-3">
                  {book.title}
                </p>
                <p className="text-[9px] italic mt-1 opacity-80">{book.author}</p>
              </div>
            </div>
            <p className="text-primary text-xs font-semibold line-clamp-2 group-hover:text-accent transition-colors leading-snug">
              {book.title}
            </p>
            {book.rating && <StarRating rating={book.rating} size="sm" />}
            <p className="text-primary font-bold text-sm mt-0.5">₹{book.price}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
