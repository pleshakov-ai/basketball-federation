'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface Team {
  id: string;
  name: string;
  slug: string;
  city: string;
  logoUrl: string;
  description: string;
  founded: number;
  active: boolean;
}

export default function EditTeamPage({ params }: { params: Promise<{ id: string }> }) {
  const [team, setTeam] = useState<Team | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!team) return;

    setIsSaving(true);
    try {
      const response = await fetch(`/api/teams/${team.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(team),
      });

      if (!response.ok) {
        throw new Error('Failed to update team');
      }

      alert('Команду оновлено успішно!');
      router.push('/admin/teams');
    } catch (error) {
      console.error('Error updating team:', error);
      alert('Помилка оновлення команди');
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (field: keyof Team, value: string | number | boolean) => {
    if (!team) return;
    setTeam({ ...team, [field]: value });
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
        <h1 className="text-4xl font-bold text-gradient mb-4">
          Редагування команди
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Внесіть зміни до інформації про команду
        </p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Інформація про команду</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Назва команди *</Label>
                <Input
                  id="name"
                  value={team.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  required
                  placeholder="Введіть назву команди"
                />
              </div>

              <div>
                <Label htmlFor="city">Місто</Label>
                <Input
                  id="city"
                  value={team.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  placeholder="Введіть місто"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="slug">URL slug *</Label>
              <Input
                id="slug"
                value={team.slug}
                onChange={(e) => handleChange('slug', e.target.value)}
                required
                placeholder="team-slug"
                pattern="[a-z0-9-]+"
                title="Тільки малі літери, цифри та дефіси"
              />
              <p className="text-sm text-gray-500 mt-1">
                Використовується для URL адреси команди
              </p>
            </div>

            <div>
              <Label htmlFor="logoUrl">URL логотипу</Label>
              <Input
                id="logoUrl"
                value={team.logoUrl}
                onChange={(e) => handleChange('logoUrl', e.target.value)}
                placeholder="https://example.com/logo.png"
                type="url"
              />
            </div>

            <div>
              <Label htmlFor="founded">Рік заснування</Label>
              <Input
                id="founded"
                value={team.founded || ''}
                onChange={(e) => handleChange('founded', parseInt(e.target.value) || 0)}
                type="number"
                min="1800"
                max={new Date().getFullYear()}
                placeholder="1990"
              />
            </div>

            <div>
              <Label htmlFor="description">Опис команди</Label>
              <Textarea
                id="description"
                value={team.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Короткий опис команди..."
                rows={4}
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                id="active"
                type="checkbox"
                checked={team.active}
                onChange={(e) => handleChange('active', e.target.checked)}
                className="rounded border-gray-300"
              />
              <Label htmlFor="active">Команда активна</Label>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                disabled={isSaving}
                className="flex-1"
              >
                {isSaving ? 'Збереження...' : 'Зберегти зміни'}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push('/admin/teams')}
                className="flex-1"
              >
                Скасувати
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
