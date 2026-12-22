import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { MediaType, ProjectCategory } from '@prisma/client';
import { prisma } from '@/lib/prisma';

const updateProjectSchema = z.object({
  title: z.string().min(2).max(120).optional(),
  category: z.nativeEnum(ProjectCategory).optional(),
  mediaType: z.nativeEnum(MediaType).optional(),
  description: z.string().min(5).max(600).optional(),
  mediaUrl: z.string().min(1).optional(),
  posterUrl: z.string().optional().nullable(),
  featured: z.boolean().optional(),
});

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_req: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const project = await prisma.project.findUnique({ where: { id } });

  if (!project) {
    return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
  }

  return NextResponse.json(project);
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateProjectSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid update payload.', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updated = await prisma.project.update({
      where: { id },
      data: parsed.data,
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('PATCH /api/projects/[id] error:', error);
    return NextResponse.json(
      { error: 'Failed to update project.' },
      { status: 500 }
    );
  }
}

export async function DELETE(_req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    await prisma.project.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    console.error('DELETE /api/projects/[id] error:', error);
    return NextResponse.json(
      { error: 'Failed to delete project.' },
      { status: 500 }
    );
  }
}