import { PrismaClient, ProjectCategory, MediaType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const sampleProjects = [
    {
      title: 'Brand Campaign Reel',
      category: ProjectCategory.VIDEO,
      mediaType: MediaType.VIDEO,
      description:
        'Captured on location, edited in Premiere Pro, and color graded in DaVinci Resolve.',
      mediaUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
      posterUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',
      featured: true,
    },
    {
      title: 'Portrait & Event Series',
      category: ProjectCategory.PHOTO,
      mediaType: MediaType.IMAGE,
      description:
        'Crisp framing and natural lighting coverage for client branding and social media.',
      mediaUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
      posterUrl: null,
      featured: true,
    },
    {
      title: 'Editorial Photo Polish',
      category: ProjectCategory.RETOUCH,
      mediaType: MediaType.IMAGE,
      description:
        'Detailed skin cleanup, color balance, and high-resolution delivery in Photoshop.',
      mediaUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&q=80',
      posterUrl: null,
      featured: false,
    },
  ];

  for (const project of sampleProjects) {
    await prisma.project.create({ data: project });
  }

  console.log('Seeded Yonathan Zeleke portfolio projects.');
}

main()
  .catch((e) => {
    console.error(e);
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });