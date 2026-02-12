import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "products.db");
const db = new Database(dbPath);

// Create products table
export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL NOT NULL,
      productCategory TEXT NOT NULL,
      imageUrl TEXT NOT NULL,
      rating REAL DEFAULT 0,
      reviewCount INTEGER DEFAULT 0,
      inStock BOOLEAN DEFAULT 1,
      brand TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Check if table is empty and seed data
  const count = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number };
  
  if (count.count === 0) {
    seedDatabase();
  }
}

// Seed database with sample products
function seedDatabase() {
  const insert = db.prepare(`
    INSERT INTO products (name, description, price, productCategory, imageUrl, rating, reviewCount, inStock, brand)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // Books
  const books = [
    {
      name: "The Great Gatsby",
      description: "A classic American novel by F. Scott Fitzgerald set in the Jazz Age",
      price: 12.99,
      category: "books",
      imageUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=400&fit=crop",
      rating: 4.5,
      reviewCount: 1234,
      inStock: 1,
      brand: "Scribner"
    },
    {
      name: "To Kill a Mockingbird",
      description: "Harper Lee's Pulitzer Prize-winning masterwork of honor and injustice",
      price: 14.99,
      category: "books",
      imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
      rating: 4.8,
      reviewCount: 2145,
      inStock: 1,
      brand: "Harper Perennial"
    },
    {
      name: "1984",
      description: "George Orwell's dystopian social science fiction novel",
      price: 13.99,
      category: "books",
      imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop",
      rating: 4.7,
      reviewCount: 3456,
      inStock: 1,
      brand: "Signet Classic"
    },
    {
      name: "Pride and Prejudice",
      description: "Jane Austen's romantic novel of manners",
      price: 11.99,
      category: "books",
      imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop",
      rating: 4.6,
      reviewCount: 1876,
      inStock: 1,
      brand: "Penguin Classics"
    },
    {
      name: "The Hobbit",
      description: "J.R.R. Tolkien's classic fantasy adventure",
      price: 15.99,
      category: "books",
      imageUrl: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400&h=400&fit=crop",
      rating: 4.9,
      reviewCount: 4321,
      inStock: 1,
      brand: "Mariner Books"
    }
  ];

  // Coffee Mugs
  const coffeeMugs = [
    {
      name: "Classic White Ceramic Mug",
      description: "Simple and elegant 12oz ceramic coffee mug",
      price: 9.99,
      category: "coffee mug",
      imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop",
      rating: 4.3,
      reviewCount: 567,
      inStock: 1,
      brand: "HomeEssentials"
    },
    {
      name: "Insulated Travel Mug",
      description: "Stainless steel 16oz travel mug keeps drinks hot for hours",
      price: 24.99,
      category: "coffee mug",
      imageUrl: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&h=400&fit=crop",
      rating: 4.7,
      reviewCount: 892,
      inStock: 1,
      brand: "ThermoMax"
    },
    {
      name: "Funny Cat Coffee Mug",
      description: "Ceramic mug with hilarious cat design - perfect gift",
      price: 12.99,
      category: "coffee mug",
      imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
      rating: 4.5,
      reviewCount: 423,
      inStock: 1,
      brand: "QuirkyGifts"
    },
    {
      name: "Glass Double Wall Mug",
      description: "Elegant double-walled borosilicate glass mug 10oz",
      price: 18.99,
      category: "coffee mug",
      imageUrl: "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?w=400&h=400&fit=crop",
      rating: 4.6,
      reviewCount: 234,
      inStock: 1,
      brand: "CrystalClear"
    },
    {
      name: "Personalized Name Mug",
      description: "Customizable ceramic mug with your name",
      price: 16.99,
      category: "coffee mug",
      imageUrl: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=400&h=400&fit=crop",
      rating: 4.4,
      reviewCount: 678,
      inStock: 1,
      brand: "CustomCraft"
    }
  ];

  // Sunglasses
  const sunglasses = [
    {
      name: "Classic Aviator Sunglasses",
      description: "Timeless metal frame aviator sunglasses with UV protection",
      price: 29.99,
      category: "sunglasses",
      imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop",
      rating: 4.5,
      reviewCount: 1234,
      inStock: 1,
      brand: "SkyVision"
    },
    {
      name: "Polarized Sport Sunglasses",
      description: "Lightweight sports sunglasses with polarized lenses",
      price: 39.99,
      category: "sunglasses",
      imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
      rating: 4.7,
      reviewCount: 856,
      inStock: 1,
      brand: "ActiveShade"
    },
    {
      name: "Retro Round Sunglasses",
      description: "Vintage-inspired round frame sunglasses",
      price: 22.99,
      category: "sunglasses",
      imageUrl: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=400&fit=crop",
      rating: 4.4,
      reviewCount: 432,
      inStock: 1,
      brand: "RetroChic"
    },
    {
      name: "Oversized Fashion Sunglasses",
      description: "Large frame designer-style sunglasses for women",
      price: 34.99,
      category: "sunglasses",
      imageUrl: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&h=400&fit=crop",
      rating: 4.6,
      reviewCount: 967,
      inStock: 1,
      brand: "GlamourEyes"
    },
    {
      name: "Wayfarer Style Sunglasses",
      description: "Classic square frame sunglasses for everyday wear",
      price: 27.99,
      category: "sunglasses",
      imageUrl: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400&h=400&fit=crop",
      rating: 4.5,
      reviewCount: 745,
      inStock: 1,
      brand: "UrbanShade"
    }
  ];

  const allProducts = [...books, ...coffeeMugs, ...sunglasses];
  
  const insertMany = db.transaction((products) => {
    for (const product of products) {
      insert.run(
        product.name,
        product.description,
        product.price,
        product.category,
        product.imageUrl,
        product.rating,
        product.reviewCount,
        product.inStock,
        product.brand
      );
    }
  });

  insertMany(allProducts);
  console.log("Database seeded with sample products!");
}

// Search products with optional category filter
export function searchProducts(query: string, category?: string) {
  let sql = `
    SELECT * FROM products 
    WHERE (name LIKE ? OR description LIKE ? OR brand LIKE ?)
  `;
  
  const params: any[] = [`%${query}%`, `%${query}%`, `%${query}%`];
  
  if (category) {
    sql += ` AND productCategory = ?`;
    params.push(category);
  }
  
  sql += ` ORDER BY rating DESC, reviewCount DESC`;
  
  const stmt = db.prepare(sql);
  return stmt.all(...params);
}

// Get all products (for empty search)
export function getAllProducts(category?: string) {
  let sql = `SELECT * FROM products`;
  
  if (category) {
    sql += ` WHERE productCategory = ?`;
    const stmt = db.prepare(sql);
    return stmt.all(category);
  }
  
  sql += ` ORDER BY rating DESC, reviewCount DESC`;
  const stmt = db.prepare(sql);
  return stmt.all();
}

// Get product by ID
export function getProductById(id: number) {
  const stmt = db.prepare("SELECT * FROM products WHERE id = ?");
  return stmt.get(id);
}

// Get all unique categories
export function getCategories() {
  const stmt = db.prepare("SELECT DISTINCT productCategory FROM products ORDER BY productCategory");
  return stmt.all();
}

// Initialize database on import
initDatabase();

export default db;
