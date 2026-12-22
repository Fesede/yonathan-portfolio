import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { MediaType, ProjectCategory } from '@prisma/client';
import { prisma } from '@/lib/prisma';

const createProjectSchema = z.object({
  title: z.string().min(2).max(120),
  category: z.nativeEnum(ProjectCategory),
  mediaType: z.nativeEnum(MediaType).default(MediaType.VIDEO),
  description: z.string().min(5).max(600),
  mediaUrl: z.string().min(1),
  posterUrl: z.string().optional().nullable(),
  featured: z.boolean().optional().default(false),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const rawCategory = searchParams.get('category')?.toUpperCase();
    const cursor = searchParams.get('cursor') ?? undefined;
    const rawLimit = Number(searchParams.get('limit') ?? '10');
    const limit = Number.isFinite(rawLimit)
      ? Math.min(Math.max(Math.trunc(rawLimit), 1), 30)
      : 10;

    const category =
      rawCategory && rawCategory in ProjectCategory
        ? (rawCategory as ProjectCategory)
        : undefined;

    const items = await prisma.project.findMany({
      where: category ? { category } : undefined,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: limit + 1,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    });

    const hasMore = items.length > limit;
    const data = hasMore ? items.slice(0, limit) : items;
    const nextCursor = hasMore ? data[data.length - 1]?.id ?? null : null;

    return NextResponse.json({ data, nextCursor, hasMore });
  } catch (error) {
    console.error('GET /api/projects error:', error);
    return NextResponse.json(
      { error: 'Failed to load projects.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = createProjectSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid project data.', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const project = await prisma.project.create({
      data: {
        ...parsed.data,
        posterUrl: parsed.data.posterUrl || null,
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error('POST /api/projects error:', error);
    return NextResponse.json(
      { error: 'Failed to create project.' },
      { status: 500 }
    );
  }
}