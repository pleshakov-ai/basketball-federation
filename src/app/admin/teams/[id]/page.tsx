'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

interface Team {
  id: string;
  name: string;
  slug: string;
  city: string;
  logoUrl: string;
  description: string;
  founded: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function TeamDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [team, setTeam] = useState<Team | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const { id } = await params;
        const response = await fetch(`/api/teams/${id}`);
        
        if (!response.ok) {
          throw new Error('Team not found');
        }
        
        const teamData = await response.json();
        setTeam(teamData);
      } catch (error) {
        console.error('Error fetching team:', error);
        alert('Помилка завантаження команди');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTeam();
  }, [params]);

  const handleDelete = async () => {
    if (!team || !confirm('Ви впевнені, що хочете видалити цю команду?')) {
      return;
    }

    setIsDeleting(true);
    try {
      const response = await fetch(`/api/teams/${team.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete team');
      }

      alert('Команду видалено успішно!');
      router.push('/admin/teams');
    } catch (error) {
      console.error('Error deleting team:', error);
      alert(error instanceof Error ? error.message : 'Помилка видалення команди');
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('uk-UA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Завантаження...</div>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-600">Команду не знайдено</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-4xl font-bold text-gradient">
            {team.name}
          </h1>
          <div className="flex items-center gap-2">
            <Badge variant={team.active ? "default" : "secondary"}>
              {team.active ? "Активна" : "Неактивна"}
            </Badge>
          </div>
        </div>
        
        <div className="flex gap-4">
          <Button
            onClick={() => router.push(`/admin/teams/${team.id}/edit`)}
            variant="outline"
          >
            Редагувати
          </Button>
          
          <Button
            onClick={handleDelete}
            variant="destructive"
            disabled={isDeleting}
          >
            {isDeleting ? 'Видалення...' : 'Видалити'}
          </Button>
          
          <Button
            onClick={() => router.push('/admin/teams')}
            variant="ghost"
          >
            Назад до списку
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Основна інформація</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Назва команди</label>
              <p className="text-lg font-semibold">{team.name}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-500">URL slug</label>
              <p className="font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                {team.slug}
              </p>
            </div>
            
            {team.city && (
              <div>
                <label className="text-sm font-medium text-gray-500">Місто</label>
                <p className="text-lg">{team.city}</p>
              </div>
            )}
            
            {team.founded && (
              <div>
                <label className="text-sm font-medium text-gray-500">Рік заснування</label>
                <p className="text-lg">{team.founded}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Додаткова інформація</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {team.logoUrl && (
              <div>
                <label className="text-sm font-medium text-gray-500">Логотип</label>
                <div className="mt-2">
                  <Image 
                    src={team.logoUrl} 
                    alt={`Логотип ${team.name}`}
                    width={80}
                    height={80}
                    className="w-20 h-20 object-cover rounded-lg border"
                  />
                </div>
              </div>
            )}
            
            {team.description && (
              <div>
                <label className="text-sm font-medium text-gray-500">Опис</label>
                <p className="text-gray-700 dark:text-gray-300 mt-1">
                  {team.description}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Системна інформація</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Створено</label>
              <p className="text-sm">{formatDate(team.createdAt)}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-500">Оновлено</label>
              <p className="text-sm">{formatDate(team.updatedAt)}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
