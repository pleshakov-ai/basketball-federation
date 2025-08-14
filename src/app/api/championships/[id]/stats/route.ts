import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: championshipId } = await params;

    // Отримуємо статистику команд в чемпіонаті
    const teamStats = await prisma.championshipTeam.findMany({
      where: { championshipId },
      include: {
        team: true
      },
      orderBy: [
        { points: 'desc' },
        { wins: 'desc' },
        { gamesPlayed: 'asc' }
      ]
    });

    // Отримуємо статистику гравців в чемпіонаті
    const playerStats = await prisma.gamePlayerStats.findMany({
      where: {
        game: {
          championshipId,
          status: 'FINISHED'
        }
      },
      include: {
        player: {
          include: {
            team: true
          }
        },
        game: true
      }
    });

    // Групуємо статистику гравців за гравцем
    const playerStatsMap = new Map();
    
    for (const stat of playerStats) {
      const playerId = stat.playerId;
      
      if (!playerStatsMap.has(playerId)) {
        playerStatsMap.set(playerId, {
          player: stat.player,
          gamesPlayed: 0,
          totalMinutes: 0,
          totalPoints: 0,
          totalFieldGoalsMade: 0,
          totalFieldGoalsAttempted: 0,
          totalThreePointsMade: 0,
          totalThreePointsAttempted: 0,
          totalFreeThrowsMade: 0,
          totalFreeThrowsAttempted: 0,
          totalRebounds: 0,
          totalOffensiveRebounds: 0,
          totalDefensiveRebounds: 0,
          totalAssists: 0,
          totalSteals: 0,
          totalBlocks: 0,
          totalTurnovers: 0,
          totalFouls: 0,
          totalPlusMinus: 0
        });
      }

      const playerStat = playerStatsMap.get(playerId);
      playerStat.gamesPlayed++;
      playerStat.totalMinutes += stat.minutes;
      playerStat.totalPoints += stat.points;
      playerStat.totalFieldGoalsMade += stat.fieldGoalsMade;
      playerStat.totalFieldGoalsAttempted += stat.fieldGoalsAttempted;
      playerStat.totalThreePointsMade += stat.threePointsMade;
      playerStat.totalThreePointsAttempted += stat.threePointsAttempted;
      playerStat.totalFreeThrowsMade += stat.freeThrowsMade;
      playerStat.totalFreeThrowsAttempted += stat.freeThrowsAttempted;
      playerStat.totalRebounds += stat.rebounds;
      playerStat.totalOffensiveRebounds += stat.offensiveRebounds;
      playerStat.totalDefensiveRebounds += stat.defensiveRebounds;
      playerStat.totalAssists += stat.assists;
      playerStat.totalSteals += stat.steals;
      playerStat.totalBlocks += stat.blocks;
      playerStat.totalTurnovers += stat.turnovers;
      playerStat.totalFouls += stat.fouls;
      playerStat.totalPlusMinus += stat.plusMinus;
    }

    // Конвертуємо в масив та розраховуємо середні показники
    const aggregatedPlayerStats = Array.from(playerStatsMap.values()).map(stat => ({
      id: stat.player.id,
      player: stat.player,
      gamesPlayed: stat.gamesPlayed,
      minutesPerGame: stat.gamesPlayed > 0 ? stat.totalMinutes / stat.gamesPlayed : 0,
      pointsPerGame: stat.gamesPlayed > 0 ? stat.totalPoints / stat.gamesPlayed : 0,
      fieldGoalsMade: stat.totalFieldGoalsMade,
      fieldGoalsAttempted: stat.totalFieldGoalsAttempted,
      fieldGoalsPercentage: stat.totalFieldGoalsAttempted > 0 
        ? (stat.totalFieldGoalsMade / stat.totalFieldGoalsAttempted) * 100 
        : 0,
      threePointsMade: stat.totalThreePointsMade,
      threePointsAttempted: stat.totalThreePointsAttempted,
      threePointsPercentage: stat.totalThreePointsAttempted > 0 
        ? (stat.totalThreePointsMade / stat.totalThreePointsAttempted) * 100 
        : 0,
      freeThrowsMade: stat.totalFreeThrowsMade,
      freeThrowsAttempted: stat.totalFreeThrowsAttempted,
      freeThrowsPercentage: stat.totalFreeThrowsAttempted > 0 
        ? (stat.totalFreeThrowsMade / stat.totalFreeThrowsAttempted) * 100 
        : 0,
      reboundsPerGame: stat.gamesPlayed > 0 ? stat.totalRebounds / stat.gamesPlayed : 0,
      offensiveReboundsPerGame: stat.gamesPlayed > 0 ? stat.totalOffensiveRebounds / stat.gamesPlayed : 0,
      defensiveReboundsPerGame: stat.gamesPlayed > 0 ? stat.totalDefensiveRebounds / stat.gamesPlayed : 0,
      assistsPerGame: stat.gamesPlayed > 0 ? stat.totalAssists / stat.gamesPlayed : 0,
      stealsPerGame: stat.gamesPlayed > 0 ? stat.totalSteals / stat.gamesPlayed : 0,
      blocksPerGame: stat.gamesPlayed > 0 ? stat.totalBlocks / stat.gamesPlayed : 0,
      turnoversPerGame: stat.gamesPlayed > 0 ? stat.totalTurnovers / stat.gamesPlayed : 0,
      foulsPerGame: stat.gamesPlayed > 0 ? stat.totalFouls / stat.gamesPlayed : 0,
      plusMinus: stat.totalPlusMinus
    }));

    // Отримуємо інформацію про чемпіонат
    const championship = await prisma.championship.findUnique({
      where: { id: championshipId }
    });

    return NextResponse.json({
      championship,
      teamStats,
      playerStats: aggregatedPlayerStats
    });

  } catch (error) {
    console.error('Error fetching championship stats:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
