'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface Player {
  id: string;
  firstName: string;
  lastName: string;
  number: number;
  position: string;
}

interface GameStats {
  id: string;
  playerId: string;
  minutes: number;
  points: number;
  fieldGoalsMade: number;
  fieldGoalsAttempted: number;
  threePointsMade: number;
  threePointsAttempted: number;
  freeThrowsMade: number;
  freeThrowsAttempted: number;
  rebounds: number;
  offensiveRebounds: number;
  defensiveRebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fouls: number;
  plusMinus: number;
  technicalFouls: number;
  flagrantFouls: number;
  player: Player;
}

interface GameStatsProps {
  homeTeam: {
    id: string;
    name: string;
    logoUrl?: string;
  };
  awayTeam: {
    id: string;
    name: string;
    logoUrl?: string;
  };
  homeScore: number;
  awayScore: number;
  homeStats: GameStats[];
  awayStats: GameStats[];
  quarters: {
    homeQ1: number;
    awayQ1: number;
    homeQ2: number;
    awayQ2: number;
    homeQ3: number;
    awayQ3: number;
    homeQ4: number;
    awayQ4: number;
  };
}

export function GameStats({ homeTeam, awayTeam, homeScore, awayScore, homeStats, awayStats, quarters }: GameStatsProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const calculateTeamStats = (stats: GameStats[]) => {
    return stats.reduce((acc, stat) => ({
      points: acc.points + stat.points,
      fieldGoalsMade: acc.fieldGoalsMade + stat.fieldGoalsMade,
      fieldGoalsAttempted: acc.fieldGoalsAttempted + stat.fieldGoalsAttempted,
      threePointsMade: acc.threePointsMade + stat.threePointsMade,
      threePointsAttempted: acc.threePointsAttempted + stat.threePointsAttempted,
      freeThrowsMade: acc.freeThrowsMade + stat.freeThrowsMade,
      freeThrowsAttempted: acc.freeThrowsAttempted + stat.freeThrowsAttempted,
      rebounds: acc.rebounds + stat.rebounds,
      offensiveRebounds: acc.offensiveRebounds + stat.offensiveRebounds,
      defensiveRebounds: acc.defensiveRebounds + stat.defensiveRebounds,
      assists: acc.assists + stat.assists,
      steals: acc.steals + stat.steals,
      blocks: acc.blocks + stat.blocks,
      turnovers: acc.turnovers + stat.turnovers,
      fouls: acc.fouls + stat.fouls,
    }), {
      points: 0, fieldGoalsMade: 0, fieldGoalsAttempted: 0, threePointsMade: 0, threePointsAttempted: 0,
      freeThrowsMade: 0, freeThrowsAttempted: 0, rebounds: 0, offensiveRebounds: 0, defensiveRebounds: 0,
      assists: 0, steals: 0, blocks: 0, turnovers: 0, fouls: 0
    });
  };

  const homeTeamStats = calculateTeamStats(homeStats);
  const awayTeamStats = calculateTeamStats(awayStats);

  const formatPercentage = (made: number, attempted: number) => {
    if (attempted === 0) return '0.0%';
    return `${((made / attempted) * 100).toFixed(1)}%`;
  };

  return (
    <div className="space-y-6">
      {/* Загальний рахунок */}
      <Card className="glass-morphism">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gradient">Результат матчу</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center space-x-8">
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-600">{homeTeam.name}</div>
              <div className="text-4xl font-bold text-blue-600">{homeScore}</div>
            </div>
            <div className="text-2xl font-bold text-gray-400">-</div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-600">{awayTeam.name}</div>
              <div className="text-4xl font-bold text-red-600">{awayScore}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Рахунок по чвертях */}
      <Card className="glass-morphism">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Рахунок по чвертях</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-4 text-center">
            <div className="font-semibold text-gray-600">Команда</div>
            <div className="font-semibold text-gray-600">Q1</div>
            <div className="font-semibold text-gray-600">Q2</div>
            <div className="font-semibold text-gray-600">Q3</div>
            <div className="font-semibold text-gray-600">Q4</div>
            
            <div className="font-medium text-blue-600">{homeTeam.name}</div>
            <div className="text-lg">{quarters.homeQ1}</div>
            <div className="text-lg">{quarters.homeQ2}</div>
            <div className="text-lg">{quarters.homeQ3}</div>
            <div className="text-lg">{quarters.homeQ4}</div>
            
            <div className="font-medium text-red-600">{awayTeam.name}</div>
            <div className="text-lg">{quarters.awayQ1}</div>
            <div className="text-lg">{quarters.awayQ2}</div>
            <div className="text-lg">{quarters.awayQ3}</div>
            <div className="text-lg">{quarters.awayQ4}</div>
          </div>
        </CardContent>
      </Card>

      {/* Таблиці статистики */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Огляд</TabsTrigger>
          <TabsTrigger value="home">Домашня команда</TabsTrigger>
          <TabsTrigger value="away">Гостьова команда</TabsTrigger>
          <TabsTrigger value="comparison">Порівняння</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-blue-600">{homeTeam.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span>Очки:</span>
                  <span className="font-semibold">{homeTeamStats.points}</span>
                </div>
                <div className="flex justify-between">
                  <span>Підбирання:</span>
                  <span className="font-semibold">{homeTeamStats.rebounds}</span>
                </div>
                <div className="flex justify-between">
                  <span>Передачі:</span>
                  <span className="font-semibold">{homeTeamStats.assists}</span>
                </div>
                <div className="flex justify-between">
                  <span>Перехоплення:</span>
                  <span className="font-semibold">{homeTeamStats.steals}</span>
                </div>
                <div className="flex justify-between">
                  <span>Блоки:</span>
                  <span className="font-semibold">{homeTeamStats.blocks}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-red-600">{awayTeam.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span>Очки:</span>
                  <span className="font-semibold">{awayTeamStats.points}</span>
                </div>
                <div className="flex justify-between">
                  <span>Підбирання:</span>
                  <span className="font-semibold">{awayTeamStats.rebounds}</span>
                </div>
                <div className="flex justify-between">
                  <span>Передачі:</span>
                  <span className="font-semibold">{awayTeamStats.assists}</span>
                </div>
                <div className="flex justify-between">
                  <span>Перехоплення:</span>
                  <span className="font-semibold">{awayTeamStats.steals}</span>
                </div>
                <div className="flex justify-between">
                  <span>Блоки:</span>
                  <span className="font-semibold">{awayTeamStats.blocks}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="home">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Статистика гравців {homeTeam.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>№</TableHead>
                    <TableHead>Гравець</TableHead>
                    <TableHead>Позиція</TableHead>
                    <TableHead>Хв</TableHead>
                    <TableHead>Очки</TableHead>
                    <TableHead>Підб</TableHead>
                    <TableHead>Передачі</TableHead>
                    <TableHead>+/-</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {homeStats.map((stat) => (
                    <TableRow key={stat.id}>
                      <TableCell>{stat.player.number}</TableCell>
                      <TableCell className="font-medium">
                        {stat.player.firstName} {stat.player.lastName}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{stat.player.position}</Badge>
                      </TableCell>
                      <TableCell>{stat.minutes}</TableCell>
                      <TableCell className="font-semibold">{stat.points}</TableCell>
                      <TableCell>{stat.rebounds}</TableCell>
                      <TableCell>{stat.assists}</TableCell>
                      <TableCell className={stat.plusMinus >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {stat.plusMinus >= 0 ? '+' : ''}{stat.plusMinus}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="away">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Статистика гравців {awayTeam.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>№</TableHead>
                    <TableHead>Гравець</TableHead>
                    <TableHead>Позиція</TableHead>
                    <TableHead>Хв</TableHead>
                    <TableHead>Очки</TableHead>
                    <TableHead>Підб</TableHead>
                    <TableHead>Передачі</TableHead>
                    <TableHead>+/-</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {awayStats.map((stat) => (
                    <TableRow key={stat.id}>
                      <TableCell>{stat.player.number}</TableCell>
                      <TableCell className="font-medium">
                        {stat.player.firstName} {stat.player.lastName}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{stat.player.position}</Badge>
                      </TableCell>
                      <TableCell>{stat.minutes}</TableCell>
                      <TableCell className="font-semibold">{stat.points}</TableCell>
                      <TableCell>{stat.rebounds}</TableCell>
                      <TableCell>{stat.assists}</TableCell>
                      <TableCell className={stat.plusMinus >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {stat.plusMinus >= 0 ? '+' : ''}{stat.plusMinus}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Детальне порівняння команд</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Показник</TableHead>
                    <TableHead className="text-center">{homeTeam.name}</TableHead>
                    <TableHead className="text-center">{awayTeam.name}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Очки</TableCell>
                    <TableCell className="text-center font-semibold">{homeTeamStats.points}</TableCell>
                    <TableCell className="text-center font-semibold">{awayTeamStats.points}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">2-очкові кидки</TableCell>
                    <TableCell className="text-center">
                      {homeTeamStats.fieldGoalsMade}/{homeTeamStats.fieldGoalsAttempted} 
                      ({formatPercentage(homeTeamStats.fieldGoalsMade, homeTeamStats.fieldGoalsAttempted)})
                    </TableCell>
                    <TableCell className="text-center">
                      {awayTeamStats.fieldGoalsMade}/{awayTeamStats.fieldGoalsAttempted}
                      ({formatPercentage(awayTeamStats.fieldGoalsMade, awayTeamStats.fieldGoalsAttempted)})
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">3-очкові кидки</TableCell>
                    <TableCell className="text-center">
                      {homeTeamStats.threePointsMade}/{homeTeamStats.threePointsAttempted}
                      ({formatPercentage(homeTeamStats.threePointsMade, homeTeamStats.threePointsAttempted)})
                    </TableCell>
                    <TableCell className="text-center">
                      {awayTeamStats.threePointsMade}/{awayTeamStats.threePointsAttempted}
                      ({formatPercentage(awayTeamStats.threePointsMade, awayTeamStats.threePointsAttempted)})
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Штрафні кидки</TableCell>
                    <TableCell className="text-center">
                      {homeTeamStats.freeThrowsMade}/{homeTeamStats.freeThrowsAttempted}
                      ({formatPercentage(homeTeamStats.freeThrowsMade, homeTeamStats.freeThrowsAttempted)})
                    </TableCell>
                    <TableCell className="text-center">
                      {awayTeamStats.freeThrowsMade}/{awayTeamStats.freeThrowsAttempted}
                      ({formatPercentage(awayTeamStats.freeThrowsMade, awayTeamStats.freeThrowsAttempted)})
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Підбирання</TableCell>
                    <TableCell className="text-center">{homeTeamStats.rebounds}</TableCell>
                    <TableCell className="text-center">{awayTeamStats.rebounds}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Передачі</TableCell>
                    <TableCell className="text-center">{homeTeamStats.assists}</TableCell>
                    <TableCell className="text-center">{awayTeamStats.assists}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Перехоплення</TableCell>
                    <TableCell className="text-center">{homeTeamStats.steals}</TableCell>
                    <TableCell className="text-center">{awayTeamStats.steals}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Блоки</TableCell>
                    <TableCell className="text-center">{homeTeamStats.blocks}</TableCell>
                    <TableCell className="text-center">{awayTeamStats.blocks}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Втрати</TableCell>
                    <TableCell className="text-center">{homeTeamStats.turnovers}</TableCell>
                    <TableCell className="text-center">{awayTeamStats.turnovers}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Фоли</TableCell>
                    <TableCell className="text-center">{homeTeamStats.fouls}</TableCell>
                    <TableCell className="text-center">{awayTeamStats.fouls}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
