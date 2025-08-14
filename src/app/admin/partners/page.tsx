"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { Plus, Edit, Trash2, ExternalLink, Eye, EyeOff } from "lucide-react"
import Link from "next/link"

interface Partner {
  id: string
  name: string
  logoUrl: string
  websiteUrl: string | null
  description: string | null
  active: boolean
  order: number
}

export default function PartnersPage() {
  const [partners, setPartners] = useState<Partner[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    logoUrl: '',
    websiteUrl: '',
    description: '',
    active: true,
    order: 0
  })

  useEffect(() => {
    fetchPartners()
  }, [])

  const fetchPartners = async () => {
    try {
      const response = await fetch('/api/admin/partners')
      if (response.ok) {
        const data = await response.json()
        setPartners(data)
      }
    } catch (error) {
      console.error('Помилка завантаження партнерів:', error)
      toast.error('Помилка завантаження партнерів')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const url = editingPartner 
        ? `/api/admin/partners/${editingPartner.id}`
        : '/api/admin/partners'
      
      const method = editingPartner ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast.success(editingPartner ? 'Партнера оновлено' : 'Партнера додано')
        setShowForm(false)
        setEditingPartner(null)
        resetForm()
        fetchPartners()
      } else {
        toast.error('Помилка збереження')
      }
    } catch (error) {
      console.error('Помилка збереження:', error)
      toast.error('Помилка збереження')
    }
  }

  const handleEdit = (partner: Partner) => {
    setEditingPartner(partner)
    setFormData({
      name: partner.name,
      logoUrl: partner.logoUrl,
      websiteUrl: partner.websiteUrl || '',
      description: partner.description || '',
      active: partner.active,
      order: partner.order
    })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Ви впевнені, що хочете видалити цього партнера?')) return
    
    try {
      const response = await fetch(`/api/admin/partners/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast.success('Партнера видалено')
        fetchPartners()
      } else {
        toast.error('Помилка видалення')
      }
    } catch (error) {
      console.error('Помилка видалення:', error)
      toast.error('Помилка видалення')
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      logoUrl: '',
      websiteUrl: '',
      description: '',
      active: true,
      order: 0
    })
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingPartner(null)
    resetForm()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg">Завантаження...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Керування партнерами</h1>
          <p className="text-muted-foreground">
            Додавання, редагування та видалення партнерів сайту
          </p>
        </div>
        <Button onClick={() => setShowForm(true)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Додати партнера
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingPartner ? 'Редагування партнера' : 'Новий партнер'}
            </CardTitle>
            <CardDescription>
              Заповніть інформацію про партнера
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Назва партнера *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Назва компанії"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="order">Порядок відображення</Label>
                  <Input
                    id="order"
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="logoUrl">URL логотипу *</Label>
                <Input
                  id="logoUrl"
                  value={formData.logoUrl}
                  onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                  placeholder="https://example.com/logo.png"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="websiteUrl">Веб-сайт</Label>
                <Input
                  id="websiteUrl"
                  value={formData.websiteUrl}
                  onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                  placeholder="https://example.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Опис</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Короткий опис партнера"
                  rows={3}
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  id="active"
                  type="checkbox"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  className="rounded"
                />
                <Label htmlFor="active">Активний партнер</Label>
              </div>

              <div className="flex space-x-2">
                <Button type="submit">
                  {editingPartner ? 'Оновити' : 'Додати'}
                </Button>
                <Button type="button" variant="outline" onClick={handleCancel}>
                  Скасувати
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Список партнерів</CardTitle>
          <CardDescription>
            Всі партнери, які відображаються на сайті
          </CardDescription>
        </CardHeader>
        <CardContent>
          {partners.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Партнерів ще не додано
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Логотип</TableHead>
                  <TableHead>Назва</TableHead>
                  <TableHead>Веб-сайт</TableHead>
                  <TableHead>Порядок</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Дії</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {partners.map((partner) => (
                  <TableRow key={partner.id}>
                    <TableCell>
                      <img 
                        src={partner.logoUrl} 
                        alt={partner.name}
                        className="h-12 w-12 object-contain rounded"
                      />
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{partner.name}</div>
                        {partner.description && (
                          <div className="text-sm text-muted-foreground">
                            {partner.description}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {partner.websiteUrl ? (
                        <a 
                          href={partner.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-blue-600 hover:underline"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Відкрити
                        </a>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>{partner.order}</TableCell>
                    <TableCell>
                      <Badge variant={partner.active ? "default" : "secondary"}>
                        {partner.active ? (
                          <>
                            <Eye className="h-3 w-3 mr-1" />
                            Активний
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3 w-3 mr-1" />
                            Неактивний
                          </>
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(partner)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(partner.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
