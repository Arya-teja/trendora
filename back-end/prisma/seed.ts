import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function runSeed() {
  try {
    console.log('Seeding database...');

    //Hapus semua data category yang ada
    await prisma.category.deleteMany();

    const categories = [
      { name: 'Shirt', slug: 'shirt', image: '/catalog/shirt.jpg' },
      { name: 'Shoes', slug: 'shoes', image: '/catalog/shoes.jpg' },
      { name: 'Jacket', slug: 'jacket', image: '/catalog/jacket.jpg' },
      { name: 'Jeans', slug: 'jeans', image: '/catalog/ripped-jeans.jpg' },
      {
        name: 'Accessories',
        slug: 'accessories',
        image: '/catalog/accessories.jpg',
      },
      { name: 'Bag', slug: 'bag', image: '/catalog/bag.jpg' },
    ];

    for (const category of categories) {
      await prisma.category.create({
        data: category,
      });
    }
    console.log('Seeding completed.');
  } catch (error) {
    console.error('Error during seeding:', error);
  } finally {
    await prisma.$disconnect();
  }
}

runSeed();
