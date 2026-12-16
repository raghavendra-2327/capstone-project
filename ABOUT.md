# About Book Worm

## What is it?

**Book Worm** is an online bookstore web application. Visitors can browse a catalogue of books, search and filter it, add books to a cart, and check out. Registered members also get a wishlist, order history, an authors page and gift points.

It is currently a **front-end only** project: there is no server or database. Book data is sample data bundled with the app, and accounts are stored in the browser. See [TECH_STACK.md](TECH_STACK.md) for the technologies used.

## What is it used for?

- Showing how an e-commerce book store works from the customer's side, from browsing to payment.
- Serving as a front-end foundation that can later be connected to a real backend (the authentication service is written so its functions can be replaced with API calls).
- Practising a modern React + TypeScript + Tailwind setup.

## Features

### Browsing and discovery
- **Home page** with sections for the full collection, recommended books, bestsellers and new launches.
- **Category sidebar** with 19 categories (Romance, Mystery, Science Fiction, Fantasy, Biography, Self-help, Cooking, Poetry, and more).
- **Publisher browser** to narrow books by publisher.
- **Filter bar** - search by title, author or genre, plus language, format, price range and sort order (relevance, price low to high or high to low, newest, top rated).
- **Catalogue pages** for each category.
- **Book detail page** with description, rating, format, pages, language, ISBN, and related books.
- **Recommendations** - "Recommended Based on Your Orders" on the home page and cart page, based on the genres of books the user has already ordered.

### Shopping
- **Cart** - add books, change quantities, remove items; the header shows the item count.
- **Price summary** - subtotal, 12% tax, delivery (₹40, free on orders of ₹500 or more), coupon discount and gift points.
- **Coupons** - demo codes `BOOK10`, `SAVE50` and `READ20`.
- **Gift points** - members can redeem points against an order (1 point = ₹1).
- **Checkout** - saved or new delivery address, then a payment pop-up with credit card, debit card, UPI and wallet options, followed by an order confirmation.

### Accounts
- **Register and log in** - new members receive 100 welcome gift points.
- **Guest browsing** - anyone can browse and fill a cart; paying requires an account, and guests are redirected to the login page at checkout.
- **Members-only pages** - Orders, Wishlist and Writers are protected routes.
- **User menu** with the member's name, gift points balance and sign-out.

### Member pages
- **My Orders** - past orders with status (Delivered, Shipped, Processing, Cancelled).
- **Wishlist** - saved per user, with quick add-to-cart and remove.
- **Writers** - searchable list of authors in the catalogue, with the number of books for each.

### Look and feel
- Dark and light themes with a toggle; the choice is remembered.
- Indigo colour scheme with an amber call-to-action colour, rounded cards, hover animations and a book-spine effect on covers.
- Responsive layout with a collapsible sidebar on small screens.

## Current limitations

These are worth knowing before using the project beyond a demo:

- **No backend.** Books, publishers and sample orders are hard-coded in `src/data/books.ts`.
- **Payments are simulated.** No real payment gateway is connected, and no card or UPI details are processed or stored.
- **Authentication is for demonstration only.** Accounts, a simple password hash and a fake token are kept in `localStorage`. This is not secure and must be replaced with a real backend before production use.
- **The cart is not saved.** It lives in memory, so refreshing the page empties it.
- **Order history is sample data.** Placing a new order does not add it to the saved history.
- **Gift points balance in the cart is a fixed demo value** (250), separate from the balance shown in the user menu.
- **Coupons are checked in the browser** against a hard-coded list.

## Possible next steps

- Build a backend API (users, books, orders, payments) and replace the functions in `src/services/authService.ts` with HTTP calls.
- Store the cart and orders per user.
- Integrate a real payment provider.
- Add automated tests.

## Running the project

```bash
npm install
npm run dev       # start the development server
npm run build     # type-check and create a production build
npm run lint      # check code quality
```
