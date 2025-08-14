import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TeamStatsTable } from '@/components/stats/team-stats-table';
import { PlayerStatsTable } from '@/components/stats/player-stats-table';

// Мокові дані для демонстрації
const mockTeamStats = [
  {
    id: '1',
    team: {
      id: '1',
      name: 'Динамо Київ',
      city: 'Київ',
      logoUrl: '/logo.png'
    },
    gamesPlayed: 15,
    wins: 12,
    losses: 3,
    points: 24,
    pointsScored: 1250,
    pointsAllowed: 1100,
    fieldGoalsPercentage: 48.5,
    threePointsPercentage: 36.2,
    freeThrowsPercentage: 78.9,
    reboundsPerGame: 38.2,
    assistsPerGame: 22.1,
    stealsPerGame: 8.5,
    blocksPerGame: 4.2,
    turnoversPerGame: 12.3
  },
  {
    id: '2',
    team: {
      id: '2',
      name: 'Хімік Южне',
      city: 'Южне',
      logoUrl: '/logo.png'
    },
    gamesPlayed: 15,
    wins: 10,
    losses: 5,
    points: 20,
    pointsScored: 1180,
    pointsAllowed: 1120,
    fieldGoalsPercentage: 46.8,
    threePointsPercentage: 34.1,
    freeThrowsPercentage: 75.6,
    reboundsPerGame: 36.8,
    assistsPerGame: 20.5,
    stealsPerGame: 7.8,
    blocksPerGame: 3.9,
    turnoversPerGame: 13.1
  },
  {
    id: '3',
    team: {
      id: '3',
      name: 'Будівельник Київ',
      city: 'Київ',
      logoUrl: '/logo.png'
    },
    gamesPlayed: 15,
    wins: 8,
    losses: 7,
    points: 16,
    pointsScored: 1150,
    pointsAllowed: 1140,
    fieldGoalsPercentage: 45.2,
    threePointsPercentage: 32.8,
    freeThrowsPercentage: 72.3,
    reboundsPerGame: 35.1,
    assistsPerGame: 19.8,
    stealsPerGame: 6.9,
    blocksPerGame: 3.5,
    turnoversPerGame: 14.2
  }
];

const mockPlayerStats = [
  {
    id: '1',
    player: {
      id: '1',
      firstName: 'Олександр',
      lastName: 'Коваль',
      number: 10,
      position: 'PG',
      team: {
        id: '1',
        name: 'Динамо Київ',
        logoUrl: '/logo.png'
      }
    },
    gamesPlayed: 15,
    minutesPerGame: 32.5,
    pointsPerGame: 18.2,
    fieldGoalsMade: 120,
    fieldGoalsAttempted: 250,
    fieldGoalsPercentage: 48.0,
    threePointsMade: 45,
    threePointsAttempted: 120,
    threePointsPercentage: 37.5,
    freeThrowsMade: 85,
    freeThrowsAttempted: 100,
    freeThrowsPercentage: 85.0,
    reboundsPerGame: 4.2,
    offensiveReboundsPerGame: 1.1,
    defensiveReboundsPerGame: 3.1,
    assistsPerGame: 6.8,
    stealsPerGame: 1.5,
    blocksPerGame: 0.3,
    turnoversPerGame: 2.8,
    foulsPerGame: 2.1,
    plusMinus: 156
  },
  {
    id: '2',
    player: {
      id: '2',
      firstName: 'Михайло',
      lastName: 'Петренко',
      number: 15,
      position: 'C',
      team: {
        id: '1',
        name: 'Динамо Київ',
        logoUrl: '/logo.png'
      }
    },
    gamesPlayed: 15,
    minutesPerGame: 28.3,
    pointsPerGame: 14.8,
    fieldGoalsMade: 95,
    fieldGoalsAttempted: 180,
    fieldGoalsPercentage: 52.8,
    threePointsMade: 12,
    threePointsAttempted: 35,
    threePointsPercentage: 34.3,
    freeThrowsMade: 65,
    freeThrowsAttempted: 85,
    freeThrowsPercentage: 76.5,
    reboundsPerGame: 9.5,
    offensiveReboundsPerGame: 3.2,
    defensiveReboundsPerGame: 6.3,
    assistsPerGame: 2.1,
    stealsPerGame: 0.8,
    blocksPerGame: 1.8,
    turnoversPerGame: 2.1,
    foulsPerGame: 3.2,
    plusMinus: 142
  }
];

export default function StatsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gradient mb-4">
          Статистика чемпіонату
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Детальна статистика команд та гравців української баскетбольної ліги
        </p>
      </div>

      <Tabs defaultValue="teams" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="teams">Статистика команд</TabsTrigger>
          <TabsTrigger value="players">Статистика гравців</TabsTrigger>
        </TabsList>

        <TabsContent value="teams" className="space-y-6">
          <TeamStatsTable 
            stats={mockTeamStats} 
            championshipName="Українська баскетбольна ліга 2024/25"
          />
        </TabsContent>

        <TabsContent value="players" className="space-y-6">
          <PlayerStatsTable 
            stats={mockPlayerStats} 
            championshipName="Українська баскетбольна ліга 2024/25"
          />
        </TabsContent>
      </Tabs>

      {/* Додаткова інформація */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-morphism">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Про статистику</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Статистика оновлюється після кожного матчу. Всі показники розраховані 
              на основі офіційних протоколів ігор.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-morphism">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Критерії лідерства</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Для включення в статистику гравців необхідно зіграти мінімум 3 матчі 
              в сезоні. Статистика команд включає всі проведені ігри.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-morphism">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Оновлення</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Статистика оновлюється в реальному часі під час матчів та 
              після їх завершення. Останнє оновлення: сьогодні.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
