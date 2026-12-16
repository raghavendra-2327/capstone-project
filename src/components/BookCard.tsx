import { ShoppingCart } from 'lucide-react';
import type { Book } from '../types';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';

interface BookCardProps {
  book: Book;
  onClick?: (book: Book) => void;
}

export default function BookCard({ book, onClick }: BookCardProps) {
  const { addToCart } = useCart();

  const discount = book.originalPrice
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : 0;

  return (
    <div
      className="group relative flex flex-col cursor-pointer overflow-hidden rounded-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--bw-accent)] hover:shadow-[var(--bw-shadow-lg)]"
      onClick={() => onClick?.(book)}
      style={{
        background: 'var(--bw-bg-surface)',
        border: '1px solid var(--bw-border)',
        boxShadow: 'var(--bw-shadow-sm)',
      }}
    >
      {/* Cover */}
      <div
        className="relative w-full h-48 flex flex-col items-center justify-center px-4 py-5 text-center overflow-hidden"
        style={{
          backgroundColor: book.coverColor,
          color: book.coverTextColor,
          backgroundImage:
            'linear-gradient(90deg, rgba(0,0,0,0.28) 0, rgba(0,0,0,0.08) 6px, rgba(255,255,255,0.10) 8px, transparent 14px), linear-gradient(180deg, rgba(255,255,255,0.08), rgba(0,0,0,0.18))',
        }}
      >
        <p className="font-bold text-xs leading-snug uppercase tracking-widest line-clamp-3 transition-transform duration-300 group-hover:scale-105">
          {book.title}
        </p>
        <div
          className="w-10 h-0.5 rounded-full my-2.5 opacity-50"
          style={{ backgroundColor: book.coverTextColor }}
        />
        <p className="text-[10px] italic opacity-80">{book.author}</p>

        {discount > 0 && (
          <span
            className="absolute top-2.5 right-2.5 rounded-full px-2 py-0.5 text-[10px] font-bold shadow-md"
            style={{ background: 'var(--bw-action)', color: 'var(--bw-text-inverse)' }}
          >
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-3.5 gap-1.5">
        <h3
          className="text-sm font-semibold leading-snug line-clamp-2 transition-colors duration-200 group-hover:text-accent"
          style={{ color: 'var(--bw-text-primary)' }}
        >
          {book.title}
        </h3>
        <p className="text-xs font-medium" style={{ color: 'var(--bw-text-secondary)' }}>
          by <span style={{ color: 'var(--bw-accent)' }}>{book.author}</span>
        </p>

        {book.rating && (
          <StarRating rating={book.rating} count={book.ratingCount} size="sm" />
        )}

        <div className="flex flex-wrap gap-1.5 mt-0.5">
          {book.genres.slice(0, 2).map((g) => (
            <span
              key={g}
              className="text-[10px] font-medium rounded-full px-2 py-0.5"
              style={{
                background: 'var(--bw-accent-subtle)',
                border: '1px solid var(--bw-accent-border)',
                color: 'var(--bw-accent)',
              }}
            >
              {g}
            </span>
          ))}
        </div>

        {/* Price row — pinned to bottom */}
        <div
          className="flex items-center justify-between mt-auto pt-3"
          style={{ borderTop: '1px solid var(--bw-border-subtle)' }}
        >
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold text-base" style={{ color: 'var(--bw-text-primary)' }}>
              ₹{book.price}
            </span>
            {book.originalPrice && (
              <span className="text-xs line-through" style={{ color: 'var(--bw-text-muted)' }}>
                ₹{book.originalPrice}
              </span>
            )}
          </div>

          {/* Quick add-to-cart */}
          <button
            onClick={(e) => { e.stopPropagation(); addToCart(book); }}
            title="Add to cart"
            aria-label="Add to cart"
            className="flex items-center justify-center rounded-full shrink-0 w-8 h-8 transition-all duration-200 hover:scale-110 active:scale-95 hover:brightness-110"
            style={{
              background: 'var(--bw-cta)',
              color: 'var(--bw-cta-text)',
              boxShadow: 'var(--bw-shadow-sm)',
            }}
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[10px]" style={{ color: 'var(--bw-text-muted)' }}>
          Delivery by {book.deliveryDate}
        </p>
      </div>
    </div>
  );
}
