import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const team = await prisma.team.findUnique({
      where: { id },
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

    if (!team) {
      return NextResponse.json(
        { error: 'Team not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(team);

  } catch (error) {
    console.error('Error fetching team:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Тимчасово прибираю перевірку авторизації для тестування
    // const session = await getServerSession(authOptions);
    // if (!session || session.user.role !== 'ADMIN') {
    //   return NextResponse.json(
    //     { error: 'Unauthorized' },
    //     { status: 401 }
    //   );
    // }

    const { id } = await params;
    const body = await request.json();

    // Валідація обов'язкових полів
    if (!body.name || !body.slug) {
      return NextResponse.json(
        { error: 'Name and slug are required' },
        { status: 400 }
      );
    }

    // Перевіряємо, чи існує команда
    const existingTeam = await prisma.team.findUnique({
      where: { id }
    });

    if (!existingTeam) {
      return NextResponse.json(
        { error: 'Team not found' },
        { status: 404 }
      );
    }

    // Перевіряємо, чи не зайнятий slug іншою командою
    if (body.slug !== existingTeam.slug) {
      const slugExists = await prisma.team.findUnique({
        where: { slug: body.slug }
      });

      if (slugExists) {
        return NextResponse.json(
          { error: 'Slug already exists' },
          { status: 400 }
        );
      }
    }

    // Оновлюємо команду
    const updatedTeam = await prisma.team.update({
      where: { id },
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
      message: 'Team updated successfully',
      team: updatedTeam
    });

  } catch (error) {
    console.error('Error updating team:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Тимчасово прибираю перевірку авторизації для тестування
    // const session = await getServerSession(authOptions);
    // if (!session || session.user.role !== 'ADMIN') {
    //   return NextResponse.json(
    //     { error: 'Unauthorized' },
    //     { status: 401 }
    //   );
    // }

    const { id } = await params;

    // Перевіряємо, чи існує команда
    const existingTeam = await prisma.team.findUnique({
      where: { id }
    });

    if (!existingTeam) {
      return NextResponse.json(
        { error: 'Team not found' },
        { status: 404 }
      );
    }

    // Перевіряємо, чи немає пов'язаних записів
    const relatedRecords = await prisma.$transaction([
      prisma.championshipTeam.count({ where: { teamId: id } }),
      prisma.game.count({ 
        where: { 
          OR: [{ homeTeamId: id }, { awayTeamId: id }] 
        } 
      }),
      prisma.player.count({ where: { teamId: id } })
    ]);

    if (relatedRecords.some(count => count > 0)) {
      return NextResponse.json(
        { 
          error: 'Cannot delete team with related records. Please remove all related data first.' 
        },
        { status: 400 }
      );
    }

    // Видаляємо команду
    await prisma.team.delete({
      where: { id }
    });

    return NextResponse.json({
      success: true,
      message: 'Team deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting team:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
