import db from './db';

interface DummyJsonProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  images: string[];
  rating: number;
  thumbnail: string;
}

interface DummyJsonResponse {
  products: DummyJsonProduct[];
  total: number;
  skip: number;
  limit: number;
}

export async function seedDatabase(): Promise<void> {
  console.log('Fetching products from dummyjson API...');

  try {
    const response = await fetch('https://dummyjson.com/products?limit=20');
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.statusText}`);
    }

    const data: DummyJsonResponse = await response.json();
    const products = data.products;

    console.log(`Fetched ${products.length} products from dummyjson.`);

    // Prepare insert statement
    const insert = db.prepare(`
      INSERT OR REPLACE INTO products (id, title, price, description, category, image, rating, thumbnail)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    // Use transaction for bulk insert
    const insertMany = db.transaction((products: DummyJsonProduct[]) => {
      for (const product of products) {
        // Use the first image from images array as the main image
        const image = product.images?.[0] || product.thumbnail || '';
        insert.run(
          product.id,
          product.title,
          product.price,
          product.description,
          product.category,
          image,
          product.rating,
          product.thumbnail
        );
      }
    });

    insertMany(products);
    console.log(`Successfully seeded ${products.length} products into database.`);
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

// Run seed if this file is executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('Database seeding complete.');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Database seeding failed:', error);
      process.exit(1);
    });
}
