'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface TeamStats {
  id: string;
  team: {
    id: string;
    name: string;
    city?: string;
    logoUrl?: string;
  };
  gamesPlayed: number;
  wins: number;
  losses: number;
  points: number;
  pointsScored: number;
  pointsAllowed: number;
  fieldGoalsPercentage: number;
  threePointsPercentage: number;
  freeThrowsPercentage: number;
  reboundsPerGame: number;
  assistsPerGame: number;
  stealsPerGame: number;
  blocksPerGame: number;
  turnoversPerGame: number;
}

interface TeamStatsTableProps {
  stats: TeamStats[];
  championshipName: string;
}

export function TeamStatsTable({ stats, championshipName }: TeamStatsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('points');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filteredAndSortedStats = stats
    .filter(stat => 
      stat.team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stat.team.city?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let aValue: number;
      let bValue: number;

      switch (sortBy) {
        case 'points':
          aValue = a.points;
          bValue = b.points;
          break;
        case 'wins':
          aValue = a.wins;
          bValue = b.wins;
          break;
        case 'winPercentage':
          aValue = a.gamesPlayed > 0 ? (a.wins / a.gamesPlayed) * 100 : 0;
          bValue = b.gamesPlayed > 0 ? (b.wins / b.gamesPlayed) * 100 : 0;
          break;
        case 'pointsScored':
          aValue = a.pointsScored;
          bValue = b.pointsScored;
          break;
        case 'pointsAllowed':
          aValue = a.pointsAllowed;
          bValue = b.pointsAllowed;
          break;
        case 'fieldGoalsPercentage':
          aValue = a.fieldGoalsPercentage;
          bValue = b.fieldGoalsPercentage;
          break;
        case 'threePointsPercentage':
          aValue = a.threePointsPercentage;
          bValue = b.threePointsPercentage;
          break;
        case 'reboundsPerGame':
          aValue = a.reboundsPerGame;
          bValue = b.reboundsPerGame;
          break;
        case 'assistsPerGame':
          aValue = a.assistsPerGame;
          bValue = b.assistsPerGame;
          break;
        default:
          aValue = a.points;
          bValue = b.points;
      }

      if (sortOrder === 'asc') {
        return aValue - bValue;
      } else {
        return bValue - aValue;
      }
    });

  const getWinPercentage = (wins: number, gamesPlayed: number) => {
    if (gamesPlayed === 0) return '0.000';
    return (wins / gamesPlayed).toFixed(3);
  };

  const getGamesBehind = (teamStats: TeamStats) => {
    if (teamStats.gamesPlayed === 0) return '-';
    
    const leader = stats.reduce((max, stat) => 
      stat.points > max.points ? stat : max
    );
    
    if (teamStats.id === leader.id) return '-';
    
    const gamesBehind = ((leader.wins - teamStats.wins) + (teamStats.losses - leader.losses)) / 2;
    return gamesBehind.toFixed(1);
  };

  return (
    <Card className="glass-morphism">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-gradient">
          Таблиця статистики - {championshipName}
        </CardTitle>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="flex-1">
            <Input
              placeholder="Пошук команди..."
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
                <SelectItem value="points">Очки</SelectItem>
                <SelectItem value="wins">Перемоги</SelectItem>
                <SelectItem value="winPercentage">% перемог</SelectItem>
                <SelectItem value="pointsScored">Забито очок</SelectItem>
                <SelectItem value="pointsAllowed">Пропущено очок</SelectItem>
                <SelectItem value="fieldGoalsPercentage">% 2-очкових</SelectItem>
                <SelectItem value="threePointsPercentage">% 3-очкових</SelectItem>
                <SelectItem value="reboundsPerGame">Підбирання за гру</SelectItem>
                <SelectItem value="assistsPerGame">Передачі за гру</SelectItem>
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
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 dark:bg-gray-800">
                <TableHead className="w-12 text-center">Місце</TableHead>
                <TableHead>Команда</TableHead>
                <TableHead className="text-center">І</TableHead>
                <TableHead className="text-center">В</TableHead>
                <TableHead className="text-center">П</TableHead>
                <TableHead className="text-center">%В</TableHead>
                <TableHead className="text-center">О</TableHead>
                <TableHead className="text-center">ГБ</TableHead>
                <TableHead className="text-center">ЗО</TableHead>
                <TableHead className="text-center">ПО</TableHead>
                <TableHead className="text-center">%2</TableHead>
                <TableHead className="text-center">%3</TableHead>
                <TableHead className="text-center">%Ш</TableHead>
                <TableHead className="text-center">П/Г</TableHead>
                <TableHead className="text-center">Пе/Г</TableHead>
                <TableHead className="text-center">Пех/Г</TableHead>
                <TableHead className="text-center">Бл/Г</TableHead>
                <TableHead className="text-center">Втр/Г</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSortedStats.map((stat, index) => (
                <TableRow key={stat.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <TableCell className="text-center font-semibold">
                    {index + 1}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      {stat.team.logoUrl && (
                        <Image 
                          src={stat.team.logoUrl} 
                          alt={stat.team.name}
                          width={32}
                          height={32}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <div className="font-medium">{stat.team.name}</div>
                        {stat.team.city && (
                          <div className="text-sm text-gray-500">{stat.team.city}</div>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">{stat.gamesPlayed}</TableCell>
                  <TableCell className="text-center font-semibold text-green-600">
                    {stat.wins}
                  </TableCell>
                  <TableCell className="text-center font-semibold text-red-600">
                    {stat.losses}
                  </TableCell>
                  <TableCell className="text-center">
                    {getWinPercentage(stat.wins, stat.gamesPlayed)}
                  </TableCell>
                  <TableCell className="text-center font-bold text-blue-600">
                    {stat.points}
                  </TableCell>
                  <TableCell className="text-center text-gray-600">
                    {getGamesBehind(stat)}
                  </TableCell>
                  <TableCell className="text-center">{stat.pointsScored}</TableCell>
                  <TableCell className="text-center">{stat.pointsAllowed}</TableCell>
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
                    {stat.reboundsPerGame.toFixed(1)}
                  </TableCell>
                  <TableCell className="text-center">
                    {stat.assistsPerGame.toFixed(1)}
                  </TableCell>
                  <TableCell className="text-center">
                    {stat.stealsPerGame.toFixed(1)}
                  </TableCell>
                  <TableCell className="text-center">
                    {stat.blocksPerGame.toFixed(1)}
                  </TableCell>
                  <TableCell className="text-center">
                    {stat.turnoversPerGame.toFixed(1)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        {/* Легенда */}
        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <h4 className="font-semibold mb-2">Легенда:</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600">
            <div><strong>І</strong> - Ігри</div>
            <div><strong>В</strong> - Перемоги</div>
            <div><strong>П</strong> - Поразки</div>
            <div><strong>%В</strong> - % Перемог</div>
            <div><strong>О</strong> - Очки</div>
            <div><strong>ГБ</strong> - Ігри від лідера</div>
            <div><strong>ЗО</strong> - Забито очок</div>
            <div><strong>ПО</strong> - Пропущено очок</div>
            <div><strong>%2</strong> - % 2-очкових</div>
            <div><strong>%3</strong> - % 3-очкових</div>
            <div><strong>%Ш</strong> - % Штрафних</div>
            <div><strong>П/Г</strong> - Підбирання за гру</div>
            <div><strong>Пе/Г</strong> - Передачі за гру</div>
            <div><strong>Пех/Г</strong> - Перехоплення за гру</div>
            <div><strong>Бл/Г</strong> - Блоки за гру</div>
            <div><strong>Втр/Г</strong> - Втрати за гру</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
