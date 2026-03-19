import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Fruits & Vegetables',
        imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=150&h=150&fit=crop&crop=faces,center'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Dairy Products',
        imageUrl: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=150&h=150&fit=crop&crop=faces,center'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Bakery',
        imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=150&h=150&fit=crop&crop=faces,center'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Beverages',
        imageUrl: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=150&h=150&fit=crop&crop=faces,center'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Snacks',
        imageUrl: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=150&h=150&fit=crop&crop=faces,center'
      }
    })
  ]);

  console.log('✅ Categories created:', categories.length);

  // Create a sample user (seller)
  const seller = await prisma.user.create({
    data: {
      name: 'LocalKart Seller',
      email: 'seller@localkart.com',
      password: 'password123', // In production, this should be hashed
      role: 'SELLER'
    }
  });

  // Create a shop
  const shop = await prisma.shop.create({
    data: {
      name: 'LocalKart Fresh Market',
      ownerId: seller.id,
      pincode: '12345',
      description: 'Fresh groceries and daily essentials'
    }
  });

  console.log('✅ Shop created:', shop.name);

  // Create sample products
  const products = [
    // Fruits & Vegetables
    {
      name: 'Fresh Apples',
      description: 'Crispy and sweet red apples, perfect for snacking',
      price: 120.0,
      stock: 50,
      imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[0].id
    },
    {
      name: 'Fresh Bananas',
      description: 'Ripe yellow bananas, rich in potassium',
      price: 60.0,
      stock: 100,
      imageUrl: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[0].id
    },
    {
      name: 'Organic Tomatoes',
      description: 'Fresh organic tomatoes, perfect for cooking',
      price: 80.0,
      stock: 30,
      imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[0].id
    },
    {
      name: 'Green Spinach',
      description: 'Fresh green spinach leaves, packed with nutrients',
      price: 40.0,
      stock: 25,
      imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[0].id
    },

    // Dairy Products
    {
      name: 'Fresh Milk (1L)',
      description: 'Pure and fresh whole milk',
      price: 55.0,
      stock: 40,
      imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[1].id
    },
    {
      name: 'Greek Yogurt',
      description: 'Creamy and protein-rich Greek yogurt',
      price: 150.0,
      stock: 20,
      imageUrl: 'https://images.unsplash.com/photo-1571212515416-cd318ca99763?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[1].id
    },

    // Bakery
    {
      name: 'Whole Wheat Bread',
      description: 'Freshly baked whole wheat bread',
      price: 35.0,
      stock: 15,
      imageUrl: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[2].id
    },
    {
      name: 'Chocolate Croissant',
      description: 'Buttery croissant with chocolate filling',
      price: 45.0,
      stock: 12,
      imageUrl: 'https://images.unsplash.com/photo-1555507036-ab794f27d934?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[2].id
    },

    // Beverages
    {
      name: 'Orange Juice (1L)',
      description: '100% pure orange juice, no added sugar',
      price: 120.0,
      stock: 25,
      imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[3].id
    },
    {
      name: 'Green Tea',
      description: 'Premium green tea leaves for a healthy drink',
      price: 200.0,
      stock: 30,
      imageUrl: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[3].id
    },

    // Snacks
    {
      name: 'Mixed Nuts',
      description: 'Roasted mixed nuts - almonds, cashews, and walnuts',
      price: 350.0,
      stock: 18,
      imageUrl: 'https://images.unsplash.com/photo-1599599810694-57a2ca8276a8?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[4].id
    },
    {
      name: 'Potato Chips',
      description: 'Crispy potato chips with sea salt',
      price: 45.0,
      stock: 50,
      imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=300&fit=crop',
      shopId: shop.id,
      categoryId: categories[4].id
    }
  ];

  for (const productData of products) {
    await prisma.product.create({ data: productData });
  }

  console.log('✅ Products created:', products.length);

  // Create a sample buyer
  const buyer = await prisma.user.create({
    data: {
      name: 'John Buyer',
      email: 'buyer@example.com',
      password: 'password123', // In production, this should be hashed
      role: 'BUYER'
    }
  });

  console.log('✅ Sample buyer created:', buyer.name);

  console.log('🎉 Database seeded successfully!');
  console.log('\n📝 Login credentials:');
  console.log('Seller: seller@localkart.com / password123');
  console.log('Buyer: buyer@example.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
