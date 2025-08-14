'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Player {
  id: string;
  firstName: string;
  lastName: string;
  number: number;
  position: string;
  team: {
    id: string;
    name: string;
    logoUrl?: string;
  };
}

interface PlayerStats {
  id: string;
  player: Player;
  gamesPlayed: number;
  minutesPerGame: number;
  pointsPerGame: number;
  fieldGoalsMade: number;
  fieldGoalsAttempted: number;
  fieldGoalsPercentage: number;
  threePointsMade: number;
  threePointsAttempted: number;
  threePointsPercentage: number;
  freeThrowsMade: number;
  freeThrowsAttempted: number;
  freeThrowsPercentage: number;
  reboundsPerGame: number;
  offensiveReboundsPerGame: number;
  defensiveReboundsPerGame: number;
  assistsPerGame: number;
  stealsPerGame: number;
  blocksPerGame: number;
  turnoversPerGame: number;
  foulsPerGame: number;
  plusMinus: number;
}

interface PlayerStatsTableProps {
  stats: PlayerStats[];
  championshipName: string;
}

export function PlayerStatsTable({ stats, championshipName }: PlayerStatsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('pointsPerGame');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [activeTab, setActiveTab] = useState('scoring');

  const filteredAndSortedStats = stats
    .filter(stat => 
      stat.player.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stat.player.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stat.player.team.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let aValue: number;
      let bValue: number;

      switch (sortBy) {
        case 'pointsPerGame':
          aValue = a.pointsPerGame;
          bValue = b.pointsPerGame;
          break;
        case 'reboundsPerGame':
          aValue = a.reboundsPerGame;
          bValue = b.reboundsPerGame;
          break;
        case 'assistsPerGame':
          aValue = a.assistsPerGame;
          bValue = b.assistsPerGame;
          break;
        case 'stealsPerGame':
          aValue = a.stealsPerGame;
          bValue = b.stealsPerGame;
          break;
        case 'blocksPerGame':
          aValue = a.blocksPerGame;
          bValue = b.blocksPerGame;
          break;
        case 'fieldGoalsPercentage':
          aValue = a.fieldGoalsPercentage;
          bValue = b.fieldGoalsPercentage;
          break;
        case 'threePointsPercentage':
          aValue = a.threePointsPercentage;
          bValue = b.threePointsPercentage;
          break;
        case 'freeThrowsPercentage':
          aValue = a.freeThrowsPercentage;
          bValue = b.freeThrowsPercentage;
          break;
        case 'minutesPerGame':
          aValue = a.minutesPerGame;
          bValue = b.minutesPerGame;
          break;
        default:
          aValue = a.pointsPerGame;
          bValue = b.pointsPerGame;
      }

      if (sortOrder === 'asc') {
        return aValue - bValue;
      } else {
        return bValue - aValue;
      }
    });

  const getPositionLabel = (position: string) => {
    const positions: { [key: string]: string } = {
      'PG': 'Розігруючий',
      'SG': 'Атакувальний',
      'SF': 'Легкий форвард',
      'PF': 'Важкий форвард',
      'C': 'Центровий'
    };
    return positions[position] || position;
  };

  const getPositionColor = (position: string) => {
    const colors: { [key: string]: string } = {
      'PG': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'SG': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'SF': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'PF': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'C': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return colors[position] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  return (
    <Card className="glass-morphism">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-gradient">
          Статистика гравців - {championshipName}
        </CardTitle>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="flex-1">
            <Input
              placeholder="Пошук гравця або команди..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Сортувати за..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pointsPerGame">Очки за гру</SelectItem>
                <SelectItem value="reboundsPerGame">Підбирання за гру</SelectItem>
                <SelectItem value="assistsPerGame">Передачі за гру</SelectItem>
                <SelectItem value="stealsPerGame">Перехоплення за гру</SelectItem>
                <SelectItem value="blocksPerGame">Блоки за гру</SelectItem>
                <SelectItem value="fieldGoalsPercentage">% 2-очкових</SelectItem>
                <SelectItem value="threePointsPercentage">% 3-очкових</SelectItem>
                <SelectItem value="freeThrowsPercentage">% Штрафних</SelectItem>
                <SelectItem value="minutesPerGame">Хвилини за гру</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortOrder} onValueChange={(value: 'asc' | 'desc') => setSortOrder(value)}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="desc">↓</SelectItem>
                <SelectItem value="asc">↑</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="scoring">Очки</TabsTrigger>
            <TabsTrigger value="rebounding">Підбирання</TabsTrigger>
            <TabsTrigger value="playmaking">Передачі</TabsTrigger>
            <TabsTrigger value="defense">Захист</TabsTrigger>
          </TabsList>

          <TabsContent value="scoring" className="space-y-4">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 dark:bg-gray-800">
                    <TableHead className="w-12 text-center">Місце</TableHead>
                    <TableHead>Гравець</TableHead>
                    <TableHead>Команда</TableHead>
                    <TableHead className="text-center">Позиція</TableHead>
                    <TableHead className="text-center">І</TableHead>
                    <TableHead className="text-center">Хв/Г</TableHead>
                    <TableHead className="text-center">О/Г</TableHead>
                    <TableHead className="text-center">%2</TableHead>
                    <TableHead className="text-center">%3</TableHead>
                    <TableHead className="text-center">%Ш</TableHead>
                    <TableHead className="text-center">+/-</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAndSortedStats
                    .filter(stat => stat.gamesPlayed >= 3) // Мінімум 3 гри для статистики
                    .slice(0, 50) // Топ 50 гравців
                    .map((stat, index) => (
                    <TableRow key={stat.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell className="text-center font-semibold">
                        {index + 1}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-sm font-semibold">
                            {stat.player.number}
                          </div>
                          <div>
                            <div className="font-medium">
                              {stat.player.firstName} {stat.player.lastName}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {stat.player.team.logoUrl && (
                            <Image 
                              src={stat.player.team.logoUrl} 
                              alt={stat.player.team.name}
                              width={24}
                              height={24}
                              className="w-6 h-6 rounded-full object-cover"
                            />
                          )}
                          <span className="text-sm">{stat.player.team.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={getPositionColor(stat.player.position)}>
                          {getPositionLabel(stat.player.position)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">{stat.gamesPlayed}</TableCell>
                      <TableCell className="text-center">{stat.minutesPerGame.toFixed(1)}</TableCell>
                      <TableCell className="text-center font-bold text-blue-600">
                        {stat.pointsPerGame.toFixed(1)}
                      </TableCell>
                      <TableCell className="text-center">
                        {stat.fieldGoalsPercentage.toFixed(1)}%
                      </TableCell>
                      <TableCell className="text-center">
                        {stat.threePointsPercentage.toFixed(1)}%
                      </TableCell>
                      <TableCell className="text-center">
                        {stat.freeThrowsPercentage.toFixed(1)}%
                      </TableCell>
                      <TableCell className="text-center">
                        <span className={stat.plusMinus >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {stat.plusMinus >= 0 ? '+' : ''}{stat.plusMinus}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="rebounding" className="space-y-4">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 dark:bg-gray-800">
                    <TableHead className="w-12 text-center">Місце</TableHead>
                    <TableHead>Гравець</TableHead>
                    <TableHead>Команда</TableHead>
                    <TableHead className="text-center">Позиція</TableHead>
                    <TableHead className="text-center">І</TableHead>
                    <TableHead className="text-center">Підб/Г</TableHead>
                    <TableHead className="text-center">Напад/Г</TableHead>
                    <TableHead className="text-center">Захист/Г</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAndSortedStats
                    .filter(stat => stat.gamesPlayed >= 3)
                    .sort((a, b) => b.reboundsPerGame - a.reboundsPerGame)
                    .slice(0, 30)
                    .map((stat, index) => (
                    <TableRow key={stat.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell className="text-center font-semibold">
                        {index + 1}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-sm font-semibold">
                            {stat.player.number}
                          </div>
                          <div>
                            <div className="font-medium">
                              {stat.player.firstName} {stat.player.lastName}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {stat.player.team.logoUrl && (
                            <Image 
                              src={stat.player.team.logoUrl} 
                              alt={stat.player.team.name}
                              width={24}
                              height={24}
                              className="w-6 h-6 rounded-full object-cover"
                            />
                          )}
                          <span className="text-sm">{stat.player.team.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={getPositionColor(stat.player.position)}>
                          {getPositionLabel(stat.player.position)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">{stat.gamesPlayed}</TableCell>
                      <TableCell className="text-center font-bold text-green-600">
                        {stat.reboundsPerGame.toFixed(1)}
                      </TableCell>
                      <TableCell className="text-center">
                        {stat.offensiveReboundsPerGame.toFixed(1)}
                      </TableCell>
                      <TableCell className="text-center">
                        {stat.defensiveReboundsPerGame.toFixed(1)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="playmaking" className="space-y-4">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 dark:bg-gray-800">
                    <TableHead className="w-12 text-center">Місце</TableHead>
                    <TableHead>Гравець</TableHead>
                    <TableHead>Команда</TableHead>
                    <TableHead className="text-center">Позиція</TableHead>
                    <TableHead className="text-center">І</TableHead>
                    <TableHead className="text-center">Передачі/Г</TableHead>
                    <TableHead className="text-center">Втрати/Г</TableHead>
                    <TableHead className="text-center">Відношення</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAndSortedStats
                    .filter(stat => stat.gamesPlayed >= 3)
                    .sort((a, b) => b.assistsPerGame - a.assistsPerGame)
                    .slice(0, 30)
                    .map((stat, index) => (
                    <TableRow key={stat.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell className="text-center font-semibold">
                        {index + 1}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-sm font-semibold">
                            {stat.player.number}
                          </div>
                          <div>
                            <div className="font-medium">
                              {stat.player.firstName} {stat.player.lastName}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {stat.player.team.logoUrl && (
                            <Image 
                              src={stat.player.team.logoUrl} 
                              alt={stat.player.team.name}
                              width={24}
                              height={24}
                              className="w-6 h-6 rounded-full object-cover"
                            />
                          )}
                          <span className="text-sm">{stat.player.team.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={getPositionColor(stat.player.position)}>
                          {getPositionLabel(stat.player.position)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">{stat.gamesPlayed}</TableCell>
                      <TableCell className="text-center font-bold text-blue-600">
                        {stat.assistsPerGame.toFixed(1)}
                      </TableCell>
                      <TableCell className="text-center">
                        {stat.turnoversPerGame.toFixed(1)}
                      </TableCell>
                      <TableCell className="text-center">
                        {stat.turnoversPerGame > 0 
                          ? (stat.assistsPerGame / stat.turnoversPerGame).toFixed(2)
                          : '-'
                        }
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="defense" className="space-y-4">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 dark:bg-gray-800">
                    <TableHead className="w-12 text-center">Місце</TableHead>
                    <TableHead>Гравець</TableHead>
                    <TableHead>Команда</TableHead>
                    <TableHead className="text-center">Позиція</TableHead>
                    <TableHead className="text-center">І</TableHead>
                    <TableHead className="text-center">Перехоплення/Г</TableHead>
                    <TableHead className="text-center">Блоки/Г</TableHead>
                    <TableHead className="text-center">Фоли/Г</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAndSortedStats
                    .filter(stat => stat.gamesPlayed >= 3)
                    .sort((a, b) => (b.stealsPerGame + b.blocksPerGame) - (a.stealsPerGame + a.blocksPerGame))
                    .slice(0, 30)
                    .map((stat, index) => (
                    <TableRow key={stat.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell className="text-center font-semibold">
                        {index + 1}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-sm font-semibold">
                            {stat.player.number}
                          </div>
                          <div>
                            <div className="font-medium">
                              {stat.player.firstName} {stat.player.lastName}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {stat.player.team.logoUrl && (
                            <Image 
                              src={stat.player.team.logoUrl} 
                              alt={stat.player.team.name}
                              width={24}
                              height={24}
                              className="w-6 h-6 rounded-full object-cover"
                            />
                          )}
                          <span className="text-sm">{stat.player.team.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={getPositionColor(stat.player.position)}>
                          {getPositionLabel(stat.player.position)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">{stat.gamesPlayed}</TableCell>
                      <TableCell className="text-center font-bold text-green-600">
                        {stat.stealsPerGame.toFixed(1)}
                      </TableCell>
                      <TableCell className="text-center font-bold text-blue-600">
                        {stat.blocksPerGame.toFixed(1)}
                      </TableCell>
                      <TableCell className="text-center">
                        {stat.foulsPerGame.toFixed(1)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
