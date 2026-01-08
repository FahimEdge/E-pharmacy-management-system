const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pharmacare';

async function seed() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    const db = client.db();

    console.log('Starting seed...');

    // Seed Categories
    const categories = [
      { name: 'Antibiotic', description: 'Antibiotic medications', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Cardiac', description: 'Cardiac medications', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Diabetic', description: 'Diabetic medications', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Pain & Fever', description: 'Pain and fever relief medications', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Renal & Digestive', description: 'Renal and digestive medications', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Vitamins & Eye', description: 'Vitamins and eye care products', createdAt: new Date(), updatedAt: new Date() },
    ];

    await db.collection('categories').deleteMany({});
    await db.collection('categories').insertMany(categories);
    console.log('✓ Categories seeded');

    // Seed Services
    const services = [
      { name: 'Online Ordering', description: 'Order medicines online', icon: 'shopping-bag', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Medicine Sales', description: 'Quality medicines', icon: 'heart', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Home Delivery', description: 'Fast delivery', icon: 'truck', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Customer Support', description: '24/7 support', icon: 'headphones', createdAt: new Date(), updatedAt: new Date() },
    ];

    await db.collection('services').deleteMany({});
    await db.collection('services').insertMany(services);
    console.log('✓ Services seeded');

    // Seed Sample Products
    const products = [
      {
        name: 'Paracetamol 500mg',
        description: 'Effective pain relief and fever reducer',
        price: 5.99,
        category: 'Pain & Fever',
        stock: 100,
        image: 'https://via.placeholder.com/400x400?text=Paracetamol',
        featured: true,
        slug: 'paracetamol-500mg',
        specifications: {
          'Dosage': '500mg',
          'Pack Size': '20 tablets',
          'Manufacturer': 'PharmaCorp'
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Ibuprofen 200mg',
        description: 'Anti-inflammatory pain relief',
        price: 7.99,
        category: 'Pain & Fever',
        stock: 80,
        image: 'https://via.placeholder.com/400x400?text=Ibuprofen',
        featured: true,
        slug: 'ibuprofen-200mg',
        specifications: {
          'Dosage': '200mg',
          'Pack Size': '30 tablets',
          'Manufacturer': 'MediCare'
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Amoxicillin 250mg',
        description: 'Broad-spectrum antibiotic',
        price: 12.99,
        category: 'Antibiotic',
        stock: 50,
        image: 'https://via.placeholder.com/400x400?text=Amoxicillin',
        featured: false,
        slug: 'amoxicillin-250mg',
        specifications: {
          'Dosage': '250mg',
          'Pack Size': '21 capsules',
          'Manufacturer': 'HealthPharm'
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Metformin 500mg',
        description: 'Diabetes medication',
        price: 8.99,
        category: 'Diabetic',
        stock: 60,
        image: 'https://via.placeholder.com/400x400?text=Metformin',
        featured: false,
        slug: 'metformin-500mg',
        specifications: {
          'Dosage': '500mg',
          'Pack Size': '60 tablets',
          'Manufacturer': 'DiabCare'
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Vitamin D3 1000IU',
        description: 'Essential vitamin supplement',
        price: 9.99,
        category: 'Vitamins & Eye',
        stock: 120,
        image: 'https://via.placeholder.com/400x400?text=Vitamin+D3',
        featured: true,
        slug: 'vitamin-d3-1000iu',
        specifications: {
          'Dosage': '1000IU',
          'Pack Size': '60 capsules',
          'Manufacturer': 'VitaminsPlus'
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
    ];

    await db.collection('products').deleteMany({});
    await db.collection('products').insertMany(products);
    console.log('✓ Products seeded');

    // Ensure Admin User exists
    const adminExists = await db.collection('users').findOne({ email: 'admin@gmail.com' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await db.collection('users').insertOne({
        name: 'Admin',
        email: 'admin@gmail.com',
        password: hashedPassword,
        role: 'admin',
        createdAt: new Date()
      });
      console.log('✓ Admin user created (admin@gmail.com / admin123)');
    } else {
      console.log('✓ Admin user already exists');
    }

    console.log('\n✅ Seed completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

seed();

