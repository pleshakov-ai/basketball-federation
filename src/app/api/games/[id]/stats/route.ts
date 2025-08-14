import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

interface PlayerStat {
  playerId: string
  minutes: number
  points: number
  fieldGoalsMade: number
  fieldGoalsAttempted: number
  threePointsMade: number
  threePointsAttempted: number
  freeThrowsMade: number
  freeThrowsAttempted: number
  rebounds: number
  offensiveRebounds: number
  defensiveRebounds: number
  assists: number
  steals: number
  blocks: number
  turnovers: number
  fouls: number
  plusMinus: number
  technicalFouls: number
  flagrantFouls: number
  player: {
    team: {
      id: string
    }
  }
}

interface GameWithPlayerStats {
  id: string
  homeTeamId: string
  awayTeamId: string
  homeScore: number | null
  awayScore: number | null
  playerStats: Array<{
    rebounds: number
    assists: number
    steals: number
    blocks: number
    turnovers: number
    player: {
      team: {
        id: string
      }
    }
  }>
  homeTeam: { id: string }
  awayTeam: { id: string }
}

interface PlayerStatWithTeam {
  rebounds: number
  assists: number
  steals: number
  blocks: number
  turnovers: number
  player: {
    team: {
      id: string
    }
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Перевіряємо авторизацію
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const { stats } = body;

    // Перевіряємо, чи існує гра
    const game = await prisma.game.findUnique({
      where: { id },
      include: {
        homeTeam: true,
        awayTeam: true,
      }
    });

    if (!game) {
      return NextResponse.json(
        { error: 'Game not found' },
        { status: 404 }
      );
    }

    // Перевіряємо існуючу статистику (можна використовувати для логування або валідації)

    // Підготовка даних для оновлення/створення
    const statsToUpsert = stats.map((stat: PlayerStat) => ({
      where: {
        gameId_playerId: {
          gameId: id,
          playerId: stat.playerId
        }
      },
      update: {
        minutes: stat.minutes,
        points: stat.points,
        fieldGoalsMade: stat.fieldGoalsMade,
        fieldGoalsAttempted: stat.fieldGoalsAttempted,
        threePointsMade: stat.threePointsMade,
        threePointsAttempted: stat.threePointsAttempted,
        freeThrowsMade: stat.freeThrowsMade,
        freeThrowsAttempted: stat.freeThrowsAttempted,
        rebounds: stat.rebounds,
        offensiveRebounds: stat.offensiveRebounds,
        defensiveRebounds: stat.defensiveRebounds,
        assists: stat.assists,
        steals: stat.steals,
        blocks: stat.blocks,
        turnovers: stat.turnovers,
        fouls: stat.fouls,
        plusMinus: stat.plusMinus,
        technicalFouls: stat.technicalFouls,
        flagrantFouls: stat.flagrantFouls,
      },
      create: {
        gameId: id,
        playerId: stat.playerId,
        minutes: stat.minutes,
        points: stat.points,
        fieldGoalsMade: stat.fieldGoalsMade,
        fieldGoalsAttempted: stat.fieldGoalsAttempted,
        threePointsMade: stat.threePointsMade,
        threePointsAttempted: stat.threePointsAttempted,
        freeThrowsMade: stat.freeThrowsMade,
        freeThrowsAttempted: stat.freeThrowsAttempted,
        rebounds: stat.rebounds,
        offensiveRebounds: stat.offensiveRebounds,
        defensiveRebounds: stat.defensiveRebounds,
        assists: stat.assists,
        steals: stat.steals,
        blocks: stat.blocks,
        turnovers: stat.turnovers,
        fouls: stat.fouls,
        plusMinus: stat.plusMinus,
        technicalFouls: stat.technicalFouls,
        flagrantFouls: stat.flagrantFouls,
      }
    }));

    // Оновлюємо/створюємо статистику гравців
    const updatedStats = await Promise.all(
      statsToUpsert.map((stat: typeof statsToUpsert[0]) => 
        prisma.gamePlayerStats.upsert(stat)
      )
    );

    // Розраховуємо загальний рахунок команд
    const homeTeamStats = stats.filter((stat: PlayerStat) => 
      stat.player.team.id === game.homeTeamId
    );
    const awayTeamStats = stats.filter((stat: PlayerStat) => 
      stat.player.team.id === game.awayTeamId
    );

    const homeScore = homeTeamStats.reduce((sum: number, stat: PlayerStat) => sum + stat.points, 0);
    const awayScore = awayTeamStats.reduce((sum: number, stat: PlayerStat) => sum + stat.points, 0);

    // Оновлюємо рахунок гри
    await prisma.game.update({
      where: { id },
      data: {
        homeScore,
        awayScore,
        status: 'FINISHED'
      }
    });

    // Оновлюємо статистику команд в чемпіонаті
    await updateChampionshipTeamStats(game.championshipId);

    return NextResponse.json({
      success: true,
      message: 'Game statistics updated successfully',
      stats: updatedStats
    });

  } catch (error) {
    console.error('Error updating game stats:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Отримуємо статистику гри
    const stats = await prisma.gamePlayerStats.findMany({
      where: { gameId: id },
      include: {
        player: {
          include: {
            team: true
          }
        }
      }
    });

    // Отримуємо інформацію про гру
    const game = await prisma.game.findUnique({
      where: { id },
      include: {
        homeTeam: true,
        awayTeam: true,
        championship: true
      }
    });

    if (!game) {
      return NextResponse.json(
        { error: 'Game not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      game,
      stats
    });

  } catch (error) {
    console.error('Error fetching game stats:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function updateChampionshipTeamStats(
  championshipId: string
) {
  try {
    // Отримуємо всі ігри чемпіонату
    const games: GameWithPlayerStats[] = await prisma.game.findMany({
      where: {
        championshipId,
        status: 'FINISHED'
      },
      include: {
        playerStats: {
          include: {
            player: {
              include: {
                team: true
              }
            }
          }
        },
        homeTeam: true,
        awayTeam: true
      }
    });

    // Отримуємо всі команди чемпіонату
    const championshipTeams = await prisma.championshipTeam.findMany({
      where: { championshipId }
    });

    // Оновлюємо статистику кожної команди
    for (const championshipTeam of championshipTeams) {
      const teamGames = games.filter(game => 
        game.homeTeamId === championshipTeam.teamId || 
        game.awayTeamId === championshipTeam.teamId
      );

      let wins = 0;
      let losses = 0;
      let pointsScored = 0;
      let pointsAllowed = 0;
      let totalRebounds = 0;
      let totalAssists = 0;
      let totalSteals = 0;
      let totalBlocks = 0;
      let totalTurnovers = 0;

      for (const game of teamGames as GameWithPlayerStats[]) {
        const isHomeTeam = game.homeTeamId === championshipTeam.teamId;
        const teamScore = isHomeTeam ? game.homeScore! : game.awayScore!;
        const opponentScore = isHomeTeam ? game.awayScore! : game.homeScore!;

        if (teamScore > opponentScore) {
          wins++;
        } else {
          losses++;
        }

        pointsScored += teamScore;
        pointsAllowed += opponentScore;

        // Збираємо статистику гравців команди
        const teamPlayerStats = game.playerStats.filter(stat => 
          stat.player.team.id === championshipTeam.teamId
        );

        totalRebounds += teamPlayerStats.reduce((sum: number, stat: PlayerStatWithTeam) => sum + stat.rebounds, 0);
        totalAssists += teamPlayerStats.reduce((sum: number, stat: PlayerStatWithTeam) => sum + stat.assists, 0);
        totalSteals += teamPlayerStats.reduce((sum: number, stat: PlayerStatWithTeam) => sum + stat.steals, 0);
        totalBlocks += teamPlayerStats.reduce((sum: number, stat: PlayerStatWithTeam) => sum + stat.blocks, 0);
        totalTurnovers += teamPlayerStats.reduce((sum: number, stat: PlayerStatWithTeam) => sum + stat.turnovers, 0);
      }

      const gamesPlayed = wins + losses;
      const points = wins * 2; // 2 очки за перемогу

      // Розраховуємо середні показники за гру
      const reboundsPerGame = gamesPlayed > 0 ? totalRebounds / gamesPlayed : 0;
      const assistsPerGame = gamesPlayed > 0 ? totalAssists / gamesPlayed : 0;
      const stealsPerGame = gamesPlayed > 0 ? totalSteals / gamesPlayed : 0;
      const blocksPerGame = gamesPlayed > 0 ? totalBlocks / gamesPlayed : 0;
      const turnoversPerGame = gamesPlayed > 0 ? totalTurnovers / gamesPlayed : 0;

      // Оновлюємо статистику команди
      await prisma.championshipTeam.update({
        where: { id: championshipTeam.id },
        data: {
          gamesPlayed,
          wins,
          losses,
          points,
          pointsScored,
          pointsAllowed,
          reboundsPerGame,
          assistsPerGame,
          stealsPerGame,
          blocksPerGame,
          turnoversPerGame
        }
      });
    }

  } catch (error) {
    console.error('Error updating championship team stats:', error);
  }
}
