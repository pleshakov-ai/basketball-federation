'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

interface Player {
  id: string;
  firstName: string;
  lastName: string;
  number: number;
  position: string;
}

interface PlayerStats {
  id?: string;
  playerId: string;
  player: Player;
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
}

interface GameStatsEditorProps {
  gameId: string;
  homeTeam: {
    id: string;
    name: string;
    players: Player[];
  };
  awayTeam: {
    id: string;
    name: string;
    players: Player[];
  };
  initialStats?: PlayerStats[];
  onSave: (stats: PlayerStats[]) => Promise<void>;
}

export function GameStatsEditor({ 
  homeTeam, 
  awayTeam, 
  initialStats = [], 
  onSave 
}: GameStatsEditorProps) {
  const [homeStats, setHomeStats] = useState<PlayerStats[]>([]);
  const [awayStats, setAwayStats] = useState<PlayerStats[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Ініціалізуємо статистику для всіх гравців
    const initializePlayerStats = (players: Player[]): PlayerStats[] => {
      return players.map(player => {
        const existingStat = initialStats.find(stat => stat.playerId === player.id);
        return existingStat || {
          playerId: player.id,
          player,
          minutes: 0,
          points: 0,
          fieldGoalsMade: 0,
          fieldGoalsAttempted: 0,
          threePointsMade: 0,
          threePointsAttempted: 0,
          freeThrowsMade: 0,
          freeThrowsAttempted: 0,
          rebounds: 0,
          offensiveRebounds: 0,
          defensiveRebounds: 0,
          assists: 0,
          steals: 0,
          blocks: 0,
          turnovers: 0,
          fouls: 0,
          plusMinus: 0,
          technicalFouls: 0,
          flagrantFouls: 0,
        };
      });
    };

    setHomeStats(initializePlayerStats(homeTeam.players));
    setAwayStats(initializePlayerStats(awayTeam.players));
  }, [homeTeam.players, awayTeam.players, initialStats]);

  const updatePlayerStat = (
    teamStats: PlayerStats[],
    playerId: string,
    field: keyof PlayerStats,
    value: number
  ) => {
    return teamStats.map(stat => 
      stat.playerId === playerId 
        ? { ...stat, [field]: value }
        : stat
    );
  };

  const handleHomeStatChange = (playerId: string, field: keyof PlayerStats, value: number) => {
    setHomeStats(prev => updatePlayerStat(prev, playerId, field, value));
  };

  const handleAwayStatChange = (playerId: string, field: keyof PlayerStats, value: number) => {
    setAwayStats(prev => updatePlayerStat(prev, playerId, field, value));
  };

  const calculateTeamScore = (stats: PlayerStats[]) => {
    return stats.reduce((total, stat) => total + stat.points, 0);
  };

  const calculateTeamRebounds = (stats: PlayerStats[]) => {
    return stats.reduce((total, stat) => total + stat.rebounds, 0);
  };

  const calculateTeamAssists = (stats: PlayerStats[]) => {
    return stats.reduce((total, stat) => total + stat.assists, 0);
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const allStats = [...homeStats, ...awayStats];
      await onSave(allStats);
      toast.success('Статистику збережено успішно!');
    } catch (error) {
      toast.error('Помилка при збереженні статистики');
      console.error('Error saving stats:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const homeTotalScore = calculateTeamScore(homeStats);
  const awayTotalScore = calculateTeamScore(awayStats);
  const homeTotalRebounds = calculateTeamRebounds(homeStats);
  const awayTotalRebounds = calculateTeamRebounds(awayStats);
  const homeTotalAssists = calculateTeamAssists(homeStats);
  const awayTotalAssists = calculateTeamAssists(awayStats);

  return (
    <div className="space-y-6">
      {/* Загальний рахунок */}
      <Card className="glass-morphism">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Загальний рахунок матчу</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div className="text-center">
              <Label className="text-sm font-medium">Домашня команда</Label>
              <div className="text-2xl font-bold text-blue-600">{homeTotalScore}</div>
            </div>
            <div className="text-center">
              <Label className="text-sm font-medium">Гостьова команда</Label>
              <div className="text-2xl font-bold text-red-600">{awayTotalScore}</div>
            </div>
            <div className="text-center">
              <Label className="text-sm font-medium">Підбирання (Д)</Label>
              <div className="text-lg font-semibold">{homeTotalRebounds}</div>
            </div>
            <div className="text-center">
              <Label className="text-sm font-medium">Підбирання (Г)</Label>
              <div className="text-lg font-semibold">{awayTotalRebounds}</div>
            </div>
            <div className="text-center">
              <Label className="text-sm font-medium">Передачі (Д)</Label>
              <div className="text-lg font-semibold">{homeTotalAssists}</div>
            </div>
            <div className="text-center">
              <Label className="text-sm font-medium">Передачі (Г)</Label>
              <div className="text-lg font-semibold">{awayTotalAssists}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Редактор статистики */}
      <Tabs defaultValue="home" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="home">{homeTeam.name}</TabsTrigger>
          <TabsTrigger value="away">{awayTeam.name}</TabsTrigger>
        </TabsList>

        <TabsContent value="home" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Статистика гравців {homeTeam.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 dark:bg-gray-800">
                      <TableHead>Гравець</TableHead>
                      <TableHead className="text-center">Хв</TableHead>
                      <TableHead className="text-center">Очки</TableHead>
                      <TableHead className="text-center">2/2</TableHead>
                      <TableHead className="text-center">3/3</TableHead>
                      <TableHead className="text-center">Ш/Ш</TableHead>
                      <TableHead className="text-center">Підб</TableHead>
                      <TableHead className="text-center">Передачі</TableHead>
                      <TableHead className="text-center">+/-</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {homeStats.map((stat) => (
                      <TableRow key={stat.playerId}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-sm font-semibold">
                              {stat.player.number}
                            </div>
                            <div>
                              <div className="font-medium">
                                {stat.player.firstName} {stat.player.lastName}
                              </div>
                              <Badge variant="secondary" className="text-xs">
                                {stat.player.position}
                              </Badge>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <Input
                            type="number"
                            min="0"
                            max="60"
                            value={stat.minutes}
                            onChange={(e) => handleHomeStatChange(stat.playerId, 'minutes', parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                          />
                        </TableCell>
                        <TableCell className="text-center">
                          <Input
                            type="number"
                            min="0"
                            value={stat.points}
                            onChange={(e) => handleHomeStatChange(stat.playerId, 'points', parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                          />
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center space-x-1">
                            <Input
                              type="number"
                              min="0"
                              value={stat.fieldGoalsMade}
                              onChange={(e) => handleHomeStatChange(stat.playerId, 'fieldGoalsMade', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                            <span>/</span>
                            <Input
                              type="number"
                              min="0"
                              value={stat.fieldGoalsAttempted}
                              onChange={(e) => handleHomeStatChange(stat.playerId, 'fieldGoalsAttempted', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center space-x-1">
                            <Input
                              type="number"
                              min="0"
                              value={stat.threePointsMade}
                              onChange={(e) => handleHomeStatChange(stat.playerId, 'threePointsMade', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                            <span>/</span>
                            <Input
                              type="number"
                              min="0"
                              value={stat.threePointsAttempted}
                              onChange={(e) => handleHomeStatChange(stat.playerId, 'threePointsAttempted', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center space-x-1">
                            <Input
                              type="number"
                              min="0"
                              value={stat.freeThrowsMade}
                              onChange={(e) => handleHomeStatChange(stat.playerId, 'freeThrowsMade', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                            <span>/</span>
                            <Input
                              type="number"
                              min="0"
                              value={stat.freeThrowsAttempted}
                              onChange={(e) => handleHomeStatChange(stat.playerId, 'freeThrowsAttempted', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <Input
                            type="number"
                            min="0"
                            value={stat.rebounds}
                            onChange={(e) => handleHomeStatChange(stat.playerId, 'rebounds', parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                          />
                        </TableCell>
                        <TableCell className="text-center">
                          <Input
                            type="number"
                            min="0"
                            value={stat.assists}
                            onChange={(e) => handleHomeStatChange(stat.playerId, 'assists', parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                          />
                        </TableCell>
                        <TableCell className="text-center">
                          <Input
                            type="number"
                            value={stat.plusMinus}
                            onChange={(e) => handleHomeStatChange(stat.playerId, 'plusMinus', parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="away" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Статистика гравців {awayTeam.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 dark:bg-gray-800">
                      <TableHead>Гравець</TableHead>
                      <TableHead className="text-center">Хв</TableHead>
                      <TableHead className="text-center">Очки</TableHead>
                      <TableHead className="text-center">2/2</TableHead>
                      <TableHead className="text-center">3/3</TableHead>
                      <TableHead className="text-center">Ш/Ш</TableHead>
                      <TableHead className="text-center">Підб</TableHead>
                      <TableHead className="text-center">Передачі</TableHead>
                      <TableHead className="text-center">+/-</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {awayStats.map((stat) => (
                      <TableRow key={stat.playerId}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-sm font-semibold">
                              {stat.player.number}
                            </div>
                            <div>
                              <div className="font-medium">
                                {stat.player.firstName} {stat.player.lastName}
                              </div>
                              <Badge variant="secondary" className="text-xs">
                                {stat.player.position}
                              </Badge>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <Input
                            type="number"
                            min="0"
                            max="60"
                            value={stat.minutes}
                            onChange={(e) => handleAwayStatChange(stat.playerId, 'minutes', parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                          />
                        </TableCell>
                        <TableCell className="text-center">
                          <Input
                            type="number"
                            min="0"
                            value={stat.points}
                            onChange={(e) => handleAwayStatChange(stat.playerId, 'points', parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                          />
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center space-x-1">
                            <Input
                              type="number"
                              min="0"
                              value={stat.fieldGoalsMade}
                              onChange={(e) => handleAwayStatChange(stat.playerId, 'fieldGoalsMade', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                            <span>/</span>
                            <Input
                              type="number"
                              min="0"
                              value={stat.fieldGoalsAttempted}
                              onChange={(e) => handleAwayStatChange(stat.playerId, 'fieldGoalsAttempted', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center space-x-1">
                            <Input
                              type="number"
                              min="0"
                              value={stat.threePointsMade}
                              onChange={(e) => handleAwayStatChange(stat.playerId, 'threePointsMade', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                            <span>/</span>
                            <Input
                              type="number"
                              min="0"
                              value={stat.threePointsAttempted}
                              onChange={(e) => handleAwayStatChange(stat.playerId, 'threePointsAttempted', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center space-x-1">
                            <Input
                              type="number"
                              min="0"
                              value={stat.freeThrowsMade}
                              onChange={(e) => handleAwayStatChange(stat.playerId, 'freeThrowsMade', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                            <span>/</span>
                            <Input
                              type="number"
                              min="0"
                              value={stat.freeThrowsAttempted}
                              onChange={(e) => handleAwayStatChange(stat.playerId, 'freeThrowsAttempted', parseInt(e.target.value) || 0)}
                              className="w-12 text-center"
                            />
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <Input
                            type="number"
                            min="0"
                            value={stat.rebounds}
                            onChange={(e) => handleAwayStatChange(stat.playerId, 'rebounds', parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                          />
                        </TableCell>
                        <TableCell className="text-center">
                          <Input
                            type="number"
                            min="0"
                            value={stat.assists}
                            onChange={(e) => handleAwayStatChange(stat.playerId, 'assists', parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                          />
                        </TableCell>
                        <TableCell className="text-center">
                          <Input
                            type="number"
                            value={stat.plusMinus}
                            onChange={(e) => handleAwayStatChange(stat.playerId, 'plusMinus', parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Кнопка збереження */}
      <div className="flex justify-center">
        <Button 
          onClick={handleSave} 
          disabled={isSaving}
          size="lg"
          className="px-8 py-3"
        >
          {isSaving ? 'Збереження...' : 'Зберегти статистику'}
        </Button>
      </div>
    </div>
  );
}
