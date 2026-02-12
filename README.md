# Amazon Clone - Product Search & Detail App

A Next.js-based e-commerce application with SQLite database, featuring product search and detail pages.

## Features

- **Product Search Page**: Grid layout displaying products with search and category filtering
- **Product Detail Page**: Detailed product information with images, ratings, and purchase options
- **SQLite Database**: Local database with products table including books, coffee mugs, and sunglasses
- **Search API**: Simple regex-based search with optional category filtering
- **Product Detail API**: Fetch individual product details by ID

## Tech Stack

- **Framework**: Next.js 16 with TypeScript
- **Database**: SQLite (better-sqlite3)
- **Styling**: Tailwind CSS
- **Image Hosting**: Unsplash placeholder images

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
npm start
```

## Database Schema

### Products Table

| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key (auto-increment) |
| name | TEXT | Product name |
| description | TEXT | Product description |
| price | REAL | Product price |
| productCategory | TEXT | Category (books, coffee mug, sunglasses) |
| imageUrl | TEXT | Product image URL |
| rating | REAL | Average rating (0-5) |
| reviewCount | INTEGER | Number of reviews |
| inStock | BOOLEAN | Stock availability |
| brand | TEXT | Product brand |
| createdAt | DATETIME | Creation timestamp |

## API Endpoints

### Search Products

```
GET /api/search?q={query}&category={category}
```

**Parameters:**
- `q` (optional): Search query (searches name, description, and brand)
- `category` (optional): Filter by product category

**Response:**
```json
{
  "success": true,
  "products": [...],
  "count": 15
}
```

### Get Product Detail

```
GET /api/product?id={productId}
```

**Parameters:**
- `id` (required): Product ID

**Response:**
```json
{
  "success": true,
  "product": {...}
}
```

## Pages

### Product Search (`/productSearch`)

- Search bar for querying products
- Category filter sidebar
- Grid layout displaying products
- Each product card links to detail page
- Shows product image, name, price, rating, and stock status

### Product Detail (`/productDetail?id={productId}`)

- Large product image
- Full product information
- Breadcrumb navigation
- Quantity selector
- Add to Cart / Buy Now buttons (UI only)
- Stock status indicator

## Sample Data

The database is automatically seeded with:
- 5 Books (e.g., The Great Gatsby, 1984, Pride and Prejudice)
- 5 Coffee Mugs (e.g., Ceramic Mug, Insulated Travel Mug)
- 5 Sunglasses (e.g., Aviator, Polarized Sport)

## Project Structure

```
.
├── app/
│   ├── api/
│   │   ├── search/route.ts      # Search API endpoint
│   │   └── product/route.ts     # Product detail API endpoint
│   ├── productSearch/
│   │   └── page.tsx             # Product search page
│   ├── productDetail/
│   │   └── page.tsx             # Product detail page
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── lib/
│   └── db.ts                    # Database initialization and queries
├── products.db                  # SQLite database (auto-generated)
└── package.json
```

## Notes

- The search uses simple regex pattern matching (not a sophisticated search engine like Elasticsearch)
- Product images are placeholder images from Unsplash
- The "Add to Cart" and "Buy Now" buttons are UI-only (no backend logic)
- Database is automatically created and seeded on first run
