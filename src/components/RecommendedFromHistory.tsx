import { ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { allBooks } from '../data/books';
import { useOrders } from '../context/OrdersContext';
import type { Book } from '../types';
import StarRating from './StarRating';

interface RecommendedFromHistoryProps {
  /** 'col' = sidebar stack (default), 'row' = horizontal scrollable strip */
  layout?: 'col' | 'row';
}

const spineShade =
  'linear-gradient(90deg, rgba(0,0,0,0.28) 0, rgba(0,0,0,0.08) 5px, rgba(255,255,255,0.10) 7px, transparent 12px), linear-gradient(180deg, rgba(255,255,255,0.08), rgba(0,0,0,0.18))';

export default function RecommendedFromHistory({ layout = 'col' }: RecommendedFromHistoryProps) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { orders } = useOrders();

  const active = orders.filter((o) => o.status !== 'Cancelled');
  const orderedIds = new Set(active.flatMap((o) => o.items.map((i) => i.book.id)));
  const orderedGenres = new Set(
    active.flatMap((o) => o.items.flatMap((i) => i.book.genres))
  );

  const recs: Book[] = allBooks
    .filter((b) => !orderedIds.has(b.id) && b.genres.some((g) => orderedGenres.has(g)))
    .slice(0, layout === 'row' ? 8 : 4);

  if (recs.length === 0) return null;

  // ── Row layout: horizontal strip on home page ──────────────────────────────
  if (layout === 'row') {
    return (
      <div className="flex gap-4 overflow-x-auto pt-1 pb-3" style={{ scrollbarWidth: 'thin' }}>
        {recs.map((book) => (
          <div
            key={book.id}
            className="group shrink-0 w-44 flex flex-col overflow-hidden rounded-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--bw-accent)] hover:shadow-[var(--bw-shadow-lg)]"
            style={{
              background: 'var(--bw-bg-surface)',
              border: '1px solid var(--bw-border)',
              boxShadow: 'var(--bw-shadow-sm)',
            }}
          >
            {/* Cover */}
            <div
              className="relative w-full h-52 overflow-hidden flex items-center justify-center px-4 py-4 text-center cursor-pointer"
              style={{
                backgroundColor: book.coverColor,
                color: book.coverTextColor,
                backgroundImage: spineShade,
              }}
              onClick={() => navigate(`/book/${book.id}`)}
            >
              <div className="transition-transform duration-300 group-hover:scale-105">
                <p className="font-bold text-[11px] uppercase leading-snug tracking-widest line-clamp-4">
                  {book.title}
                </p>
                <div
                  className="w-10 h-0.5 rounded-full mx-auto my-2.5 opacity-50"
                  style={{ backgroundColor: book.coverTextColor }}
                />
                <p className="text-[10px] italic opacity-80">{book.author}</p>
              </div>
              <span
                className="absolute top-2.5 left-2.5 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide"
                style={{
                  background: 'rgba(0,0,0,0.45)',
                  color: '#fff',
                  backdropFilter: 'blur(4px)',
                }}
              >
                For you
              </span>
            </div>

            {/* Info */}
            <div className="flex flex-col flex-1 px-3 pt-2.5 pb-3 gap-1">
              <p
                className="text-primary text-xs font-semibold leading-snug line-clamp-2 cursor-pointer group-hover:text-accent transition-colors"
                onClick={() => navigate(`/book/${book.id}`)}
              >
                {book.title}
              </p>
              <p className="text-secondary text-[11px] truncate">by {book.author}</p>
              {book.rating && (
                <div className="mt-0.5">
                  <StarRating rating={book.rating} size="sm" />
                </div>
              )}
              <span
                className="self-start mt-1 text-[10px] font-medium rounded-full px-2 py-0.5"
                style={{
                  background: 'var(--bw-accent-subtle)',
                  border: '1px solid var(--bw-accent-border)',
                  color: 'var(--bw-accent)',
                }}
              >
                {book.format}
              </span>

              {/* Price + Cart */}
              <div
                className="flex items-center justify-between mt-auto pt-3"
                style={{ borderTop: '1px solid var(--bw-border-subtle)' }}
              >
                <span className="text-primary text-sm font-bold">₹{book.price}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); addToCart(book); }}
                  title="Add to cart"
                  aria-label="Add to cart"
                  className="flex items-center justify-center rounded-full w-8 h-8 transition-all duration-200 hover:scale-110 active:scale-95 hover:brightness-110"
                  style={{
                    background: 'var(--bw-cta)',
                    color: 'var(--bw-cta-text)',
                    boxShadow: 'var(--bw-shadow-sm)',
                  }}
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // ── Column layout: sidebar card (cart page) ────────────────────────────────
  return (
    <div className="bw-card p-4">
      <h3 className="text-primary font-semibold text-sm mb-4">Based on Your Orders</h3>
      <div className="flex flex-col gap-3">
        {recs.map((book) => (
          <div
            key={book.id}
            className="group flex gap-3 p-2 -mx-2 rounded-lg transition-colors duration-200 hover:bg-[var(--bw-bg-hover)]"
          >
            {/* Mini cover */}
            <div
              className="shrink-0 w-12 h-16 overflow-hidden rounded-md flex items-center justify-center p-1 text-center cursor-pointer"
              style={{
                backgroundColor: book.coverColor,
                color: book.coverTextColor,
                backgroundImage: spineShade,
                boxShadow: 'var(--bw-shadow-sm)',
              }}
              onClick={() => navigate(`/book/${book.id}`)}
            >
              <p className="font-bold text-[8px] uppercase leading-tight line-clamp-3">{book.title}</p>
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <p
                className="text-primary text-xs font-semibold line-clamp-2 leading-snug cursor-pointer group-hover:text-accent transition-colors"
                onClick={() => navigate(`/book/${book.id}`)}
              >
                {book.title}
              </p>
              <p className="text-secondary text-[10px]">by {book.author}</p>
              {book.rating && <StarRating rating={book.rating} size="sm" />}

              <div className="flex items-center justify-between mt-1.5">
                <span className="text-primary text-sm font-bold">₹{book.price}</span>
                <button
                  onClick={() => addToCart(book)}
                  title="Add to cart"
                  aria-label="Add to cart"
                  className="flex items-center justify-center rounded-full w-7 h-7 transition-all duration-200 hover:scale-110 active:scale-95 hover:brightness-110"
                  style={{
                    background: 'var(--bw-cta)',
                    color: 'var(--bw-cta-text)',
                  }}
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
