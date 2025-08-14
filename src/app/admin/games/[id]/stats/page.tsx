import { Suspense } from 'react';
import { GameStatsEditor } from '@/components/admin/game-stats-editor';

// Мокові дані для демонстрації
const mockHomeTeam = {
  id: '1',
  name: 'Динамо Київ',
  players: [
    {
      id: '1',
      firstName: 'Олександр',
      lastName: 'Коваль',
      number: 10,
      position: 'PG'
    },
    {
      id: '2',
      firstName: 'Михайло',
      lastName: 'Петренко',
      number: 15,
      position: 'C'
    },
    {
      id: '3',
      firstName: 'Іван',
      lastName: 'Сидоренко',
      number: 8,
      position: 'SG'
    }
  ]
};

const mockAwayTeam = {
  id: '2',
  name: 'Хімік Южне',
  players: [
    {
      id: '4',
      firstName: 'Андрій',
      lastName: 'Мельник',
      number: 12,
      position: 'PF'
    },
    {
      id: '5',
      firstName: 'Віктор',
      lastName: 'Шевченко',
      number: 5,
      position: 'PG'
    },
    {
      id: '6',
      firstName: 'Сергій',
      lastName: 'Бондаренко',
      number: 22,
      position: 'SF'
    }
  ]
};

const mockInitialStats = [
  {
    id: '1',
    playerId: '1',
    player: mockHomeTeam.players[0],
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
  }
];

export default async function GameStatsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const handleSaveStats = async (stats: unknown[]) => {
    // Тут буде логіка збереження в базу даних
    console.log('Saving stats:', stats);
    
    // Імітація затримки збереження
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // В реальному додатку тут буде API виклик
    // await fetch(`/api/games/${id}/stats`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(stats)
    // });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gradient mb-4">
          Редагування статистики гри
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Внесення та редагування статистики гравців для гри ID: {id}
        </p>
      </div>

      <Suspense fallback={<div>Завантаження...</div>}>
        <GameStatsEditor
          gameId={id}
          homeTeam={mockHomeTeam}
          awayTeam={mockAwayTeam}
          initialStats={mockInitialStats}
          onSave={handleSaveStats}
        />
      </Suspense>
    </div>
  );
}
