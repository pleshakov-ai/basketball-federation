import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const teams = await prisma.team.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        slug: true,
        city: true,
        logoUrl: true,
        description: true,
        founded: true,
        active: true,
        createdAt: true,
        updatedAt: true,
      }
    });

    return NextResponse.json(teams);

  } catch (error) {
    console.error('Error fetching teams:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Валідація обов'язкових полів
    if (!body.name || !body.slug) {
      return NextResponse.json(
        { error: 'Name and slug are required' },
        { status: 400 }
      );
    }

    // Перевіряємо, чи не зайнятий slug
    const existingTeam = await prisma.team.findUnique({
      where: { slug: body.slug }
    });

    if (existingTeam) {
      return NextResponse.json(
        { error: 'Slug already exists' },
        { status: 400 }
      );
    }

    // Створюємо команду
    const team = await prisma.team.create({
      data: {
        name: body.name,
        slug: body.slug,
        city: body.city || null,
        logoUrl: body.logoUrl || null,
        description: body.description || null,
        founded: body.founded || null,
        active: body.active !== undefined ? body.active : true,
      },
      select: {
        id: true,
        name: true,
        slug: true,
        city: true,
        logoUrl: true,
        description: true,
        founded: true,
        active: true,
        createdAt: true,
        updatedAt: true,
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Team created successfully',
      team
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating team:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
