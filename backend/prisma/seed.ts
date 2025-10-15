import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function seed() {
  // Create sample stocks
  const stocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', exchange: 'NASDAQ' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', exchange: 'NASDAQ' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', exchange: 'NASDAQ' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', exchange: 'NASDAQ' },
    { symbol: 'META', name: 'Meta Platforms Inc.', exchange: 'NASDAQ' },
  ];

  for (const stock of stocks) {
    await prisma.stock.upsert({
      where: { symbol: stock.symbol },
      update: {},
      create: {
        ...stock,
        latestPrice: faker.number.float({ min: 100, max: 1000, multipleOf: 0.01 }),
        currency: 'USD',
        lastUpdated: new Date(),
        trendScore: faker.number.float({ min: -1, max: 1, multipleOf: 0.01 }),
      },
    });
  }

  // Create sample market highlights
  const highlights = [
    {
      title: 'Tech Sector Rally',
      summary: 'Technology stocks lead market gains amid AI optimism',
      relatedSymbols: ['AAPL', 'GOOGL', 'MSFT'],
      severity: 'medium',
    },
    {
      title: 'E-commerce Growth',
      summary: 'Online retail shows strong quarterly performance',
      relatedSymbols: ['AMZN'],
      severity: 'low',
    },
  ];

  for (const highlight of highlights) {
    await prisma.marketHighlight.create({
      data: highlight,
    });
  }

  console.log('Database seeded!');
}

seed()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
