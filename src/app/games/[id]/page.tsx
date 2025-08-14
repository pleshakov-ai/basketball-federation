import { Suspense } from 'react';
import { GameStats } from '@/components/game/game-stats';

// Мокові дані для демонстрації
const mockGame = {
  id: '1',
  championship: {
    id: '1',
    name: 'Українська баскетбольна ліга 2024/25',
    season: '2024/25'
  },
  homeTeam: {
    id: '1',
    name: 'Динамо Київ',
    logoUrl: '/logo.png'
  },
  awayTeam: {
    id: '2',
    name: 'Хімік Южне',
    logoUrl: '/logo.png'
  },
  gameDate: '2024-12-15T18:00:00Z',
  venue: 'Палац спорту, Київ',
  status: 'FINISHED',
  homeScore: 89,
  awayScore: 76,
  homeQ1: 22,
  awayQ1: 18,
  homeQ2: 25,
  awayQ2: 20,
  homeQ3: 20,
  awayQ3: 19,
  homeQ4: 22,
  awayQ4: 19
};

const mockHomeStats = [
  {
    id: '1',
    playerId: '1',
    player: {
      id: '1',
      firstName: 'Олександр',
      lastName: 'Коваль',
      number: 10,
      position: 'PG'
    },
    minutes: 32,
    points: 18,
    fieldGoalsMade: 7,
    fieldGoalsAttempted: 15,
    threePointsMade: 2,
    threePointsAttempted: 6,
    freeThrowsMade: 2,
    freeThrowsAttempted: 2,
    rebounds: 4,
    offensiveRebounds: 1,
    defensiveRebounds: 3,
    assists: 6,
    steals: 1,
    blocks: 0,
    turnovers: 2,
    fouls: 2,
    plusMinus: 12,
    technicalFouls: 0,
    flagrantFouls: 0
  },
  {
    id: '2',
    playerId: '2',
    player: {
      id: '2',
      firstName: 'Михайло',
      lastName: 'Петренко',
      number: 15,
      position: 'C'
    },
    minutes: 28,
    points: 16,
    fieldGoalsMade: 6,
    fieldGoalsAttempted: 12,
    threePointsMade: 1,
    threePointsAttempted: 3,
    freeThrowsMade: 3,
    freeThrowsAttempted: 4,
    rebounds: 9,
    offensiveRebounds: 3,
    defensiveRebounds: 6,
    assists: 2,
    steals: 0,
    blocks: 2,
    turnovers: 1,
    fouls: 3,
    plusMinus: 8,
    technicalFouls: 0,
    flagrantFouls: 0
  },
  {
    id: '3',
    playerId: '3',
    player: {
      id: '3',
      firstName: 'Іван',
      lastName: 'Сидоренко',
      number: 8,
      position: 'SG'
    },
    minutes: 25,
    points: 14,
    fieldGoalsMade: 5,
    fieldGoalsAttempted: 11,
    threePointsMade: 2,
    threePointsAttempted: 5,
    freeThrowsMade: 2,
    freeThrowsAttempted: 3,
    rebounds: 3,
    offensiveRebounds: 0,
    defensiveRebounds: 3,
    assists: 4,
    steals: 2,
    blocks: 0,
    turnovers: 1,
    fouls: 1,
    plusMinus: 6,
    technicalFouls: 0,
    flagrantFouls: 0
  }
];

const mockAwayStats = [
  {
    id: '4',
    playerId: '4',
    player: {
      id: '4',
      firstName: 'Андрій',
      lastName: 'Мельник',
      number: 12,
      position: 'PF'
    },
    minutes: 30,
    points: 20,
    fieldGoalsMade: 8,
    fieldGoalsAttempted: 18,
    threePointsMade: 2,
    threePointsAttempted: 7,
    freeThrowsMade: 2,
    freeThrowsAttempted: 3,
    rebounds: 7,
    offensiveRebounds: 2,
    defensiveRebounds: 5,
    assists: 3,
    steals: 1,
    blocks: 1,
    turnovers: 3,
    fouls: 2,
    plusMinus: -8,
    technicalFouls: 0,
    flagrantFouls: 0
  },
  {
    id: '5',
    playerId: '5',
    player: {
      id: '5',
      firstName: 'Віктор',
      lastName: 'Шевченко',
      number: 5,
      position: 'PG'
    },
    minutes: 28,
    points: 15,
    fieldGoalsMade: 6,
    fieldGoalsAttempted: 14,
    threePointsMade: 1,
    threePointsAttempted: 4,
    freeThrowsMade: 2,
    freeThrowsAttempted: 2,
    rebounds: 2,
    offensiveRebounds: 0,
    defensiveRebounds: 2,
    assists: 8,
    steals: 2,
    blocks: 0,
    turnovers: 2,
    fouls: 1,
    plusMinus: -6,
    technicalFouls: 0,
    flagrantFouls: 0
  },
  {
    id: '6',
    playerId: '6',
    player: {
      id: '6',
      firstName: 'Сергій',
      lastName: 'Бондаренко',
      number: 22,
      position: 'SF'
    },
    minutes: 26,
    points: 12,
    fieldGoalsMade: 4,
    fieldGoalsAttempted: 10,
    threePointsMade: 2,
    threePointsAttempted: 5,
    freeThrowsMade: 2,
    freeThrowsAttempted: 2,
    rebounds: 4,
    offensiveRebounds: 1,
    defensiveRebounds: 3,
    assists: 2,
    steals: 1,
    blocks: 0,
    turnovers: 1,
    fouls: 2,
    plusMinus: -4,
    technicalFouls: 0,
    flagrantFouls: 0
  }
];

export default async function GamePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uk-UA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusLabel = (status: string) => {
    const statuses: { [key: string]: string } = {
      'SCHEDULED': 'Заплановано',
      'LIVE': 'В прямому ефірі',
      'FINISHED': 'Завершено',
      'POSTPONED': 'Відкладено',
      'CANCELLED': 'Скасовано'
    };
    return statuses[status] || status;
  };

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'SCHEDULED': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'LIVE': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'FINISHED': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
      'POSTPONED': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'CANCELLED': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Заголовок гри */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-4xl font-bold text-gradient">
            {mockGame.homeTeam.name} vs {mockGame.awayTeam.name}
          </h1>
          <div className="flex items-center space-x-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(mockGame.status)}`}>
              {getStatusLabel(mockGame.status)}
            </span>
            <span className="text-sm text-gray-500">
              ID: {id}
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Чемпіонат</h3>
            <p className="text-xl font-bold">{mockGame.championship.name}</p>
            <p className="text-sm text-gray-500">Сезон {mockGame.championship.season}</p>
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Дата та час</h3>
            <p className="text-xl font-bold">{formatDate(mockGame.gameDate)}</p>
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Місце проведення</h3>
            <p className="text-xl font-bold">{mockGame.venue}</p>
          </div>
        </div>
      </div>

      {/* Статистика гри */}
      <Suspense fallback={<div>Завантаження статистики...</div>}>
        <GameStats
          homeTeam={mockGame.homeTeam}
          awayTeam={mockGame.awayTeam}
          homeScore={mockGame.homeScore}
          awayScore={mockGame.awayScore}
          homeStats={mockHomeStats}
          awayStats={mockAwayStats}
          quarters={{
            homeQ1: mockGame.homeQ1,
            awayQ1: mockGame.awayQ1,
            homeQ2: mockGame.homeQ2,
            awayQ2: mockGame.awayQ2,
            homeQ3: mockGame.homeQ3,
            awayQ3: mockGame.awayQ3,
            homeQ4: mockGame.homeQ4,
            awayQ4: mockGame.awayQ4
          }}
        />
      </Suspense>

      {/* Додаткова інформація */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Про гру</h3>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
            <p><strong>Дата:</strong> {formatDate(mockGame.gameDate)}</p>
            <p><strong>Статус:</strong> {getStatusLabel(mockGame.status)}</p>
            <p><strong>Місце:</strong> {mockGame.venue}</p>
            <p><strong>Чемпіонат:</strong> {mockGame.championship.name}</p>
          </div>
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Ключові моменти</h3>
          <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
            <p>• {mockGame.homeTeam.name} перемогли з рахунком {mockGame.homeScore}:{mockGame.awayScore}</p>
            <p>• Найкращий бомбардир: Олександр Коваль ({mockHomeStats[0].points} очок)</p>
            <p>• Найбільше підбирань: Михайло Петренко ({mockHomeStats[1].rebounds})</p>
            <p>• Найбільше передач: Віктор Шевченко ({mockAwayStats[1].assists})</p>
          </div>
        </div>
      </div>
    </div>
  );
}
