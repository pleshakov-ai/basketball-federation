"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"
import { Save, Globe, Mail, Phone, MapPin, Share2, Settings } from "lucide-react"

interface SiteSettings {
  id: string
  siteName: string
  siteDescription: string | null
  contactEmail: string
  contactPhone: string
  contactAddress: string
  facebookUrl: string | null
  instagramUrl: string | null
  twitterUrl: string | null
  newsletterEnabled: boolean
  partnersSectionEnabled: boolean
  metaTitle: string | null
  metaDescription: string | null
  metaKeywords: string | null
}

export default function GeneralSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/admin/settings')
      if (response.ok) {
        const data = await response.json()
        setSettings(data)
      } else {
        // Якщо налаштування не існують, створюємо дефолтні
        setSettings({
          id: '',
          siteName: 'Баскетбольна Федерація України',
          siteDescription: 'Розвиваємо 3x3 баскетбол в Україні, організовуємо турніри, підтримуємо спортсменів та популяризуємо цей динамічний вид спорту.',
          contactEmail: 'info@basketball.ua',
          contactPhone: '+380 44 123 45 67',
          contactAddress: 'м. Київ, вул. Спортивна, 1',
          facebookUrl: '',
          instagramUrl: '',
          twitterUrl: '',
          newsletterEnabled: true,
          partnersSectionEnabled: true,
          metaTitle: 'Баскетбольна Федерація України - 3x3 Basketball',
          metaDescription: 'Офіційний сайт Баскетбольної Федерації України. 3x3 баскетбол, турніри, команди, новини.',
          metaKeywords: 'баскетбол, 3x3, федерація, україна, турніри, команди'
        })
      }
    } catch (error) {
      console.error('Помилка завантаження налаштувань:', error)
      toast.error('Помилка завантаження налаштувань')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!settings) return

    setSaving(true)
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      })

      if (response.ok) {
        toast.success('Налаштування збережено успішно')
      } else {
        toast.error('Помилка збереження налаштувань')
      }
    } catch (error) {
      console.error('Помилка збереження:', error)
      toast.error('Помилка збереження налаштувань')
    } finally {
      setSaving(false)
    }
  }

  const updateField = (field: keyof SiteSettings, value: any) => {
    if (!settings) return
    setSettings(prev => prev ? { ...prev, [field]: value } : null)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg">Завантаження...</div>
      </div>
    )
  }

  if (!settings) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg text-red-600">Помилка завантаження налаштувань</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Загальні налаштування</h1>
          <p className="text-muted-foreground">
            Редагування загальних налаштувань сайту, контактних даних та блоку партнерів
          </p>
        </div>
        <Button onClick={handleSave} disabled={saving} className="flex items-center gap-2">
          <Save className="h-4 w-4" />
          {saving ? 'Збереження...' : 'Зберегти'}
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            Загальні
          </TabsTrigger>
          <TabsTrigger value="contacts" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Контакти
          </TabsTrigger>
          <TabsTrigger value="social" className="flex items-center gap-2">
            <Share2 className="h-4 w-4" />
            Соцмережі
          </TabsTrigger>
          <TabsTrigger value="seo" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            SEO
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Основна інформація</CardTitle>
              <CardDescription>
                Загальна інформація про сайт та його налаштування
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="siteName">Назва сайту</Label>
                <Input
                  id="siteName"
                  value={settings.siteName}
                  onChange={(e) => updateField('siteName', e.target.value)}
                  placeholder="Назва сайту"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="siteDescription">Опис сайту</Label>
                <Textarea
                  id="siteDescription"
                  value={settings.siteDescription || ''}
                  onChange={(e) => updateField('siteDescription', e.target.value)}
                  placeholder="Опис сайту"
                  rows={3}
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Розділ новин</Label>
                    <div className="text-sm text-muted-foreground">
                      Показувати форму підписки на новини в футері
                    </div>
                  </div>
                  <Switch
                    checked={settings.newsletterEnabled}
                    onCheckedChange={(checked) => updateField('newsletterEnabled', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Розділ партнерів</Label>
                    <div className="text-sm text-muted-foreground">
                      Показувати блок "Наші партнери" на головній сторінці
                    </div>
                  </div>
                  <Switch
                    checked={settings.partnersSectionEnabled}
                    onCheckedChange={(checked) => updateField('partnersSectionEnabled', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Контактна інформація</CardTitle>
              <CardDescription>
                Контактні дані, які відображаються в футері сайту
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="contactEmail" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email
                </Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => updateField('contactEmail', e.target.value)}
                  placeholder="info@basketball.ua"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactPhone" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Телефон
                </Label>
                <Input
                  id="contactPhone"
                  value={settings.contactPhone}
                  onChange={(e) => updateField('contactPhone', e.target.value)}
                  placeholder="+380 44 123 45 67"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactAddress" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Адреса
                </Label>
                <Input
                  id="contactAddress"
                  value={settings.contactAddress}
                  onChange={(e) => updateField('contactAddress', e.target.value)}
                  placeholder="м. Київ, вул. Спортивна, 1"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Соціальні мережі</CardTitle>
              <CardDescription>
                Посилання на соціальні мережі, які відображаються в футері
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="facebookUrl">Facebook</Label>
                <Input
                  id="facebookUrl"
                  type="url"
                  value={settings.facebookUrl || ''}
                  onChange={(e) => updateField('facebookUrl', e.target.value)}
                  placeholder="https://facebook.com/basketball.ua"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instagramUrl">Instagram</Label>
                <Input
                  id="instagramUrl"
                  type="url"
                  value={settings.instagramUrl || ''}
                  onChange={(e) => updateField('instagramUrl', e.target.value)}
                  placeholder="https://instagram.com/basketball.ua"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="twitterUrl">Twitter</Label>
                <Input
                  id="twitterUrl"
                  type="url"
                  value={settings.twitterUrl || ''}
                  onChange={(e) => updateField('twitterUrl', e.target.value)}
                  placeholder="https://twitter.com/basketball.ua"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seo" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>SEO налаштування</CardTitle>
              <CardDescription>
                Мета-дані для пошукових систем
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="metaTitle">Meta Title</Label>
                <Input
                  id="metaTitle"
                  value={settings.metaTitle || ''}
                  onChange={(e) => updateField('metaTitle', e.target.value)}
                  placeholder="Баскетбольна Федерація України - 3x3 Basketball"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="metaDescription">Meta Description</Label>
                <Textarea
                  id="metaDescription"
                  value={settings.metaDescription || ''}
                  onChange={(e) => updateField('metaDescription', e.target.value)}
                  placeholder="Офіційний сайт Баскетбольної Федерації України. 3x3 баскетбол, турніри, команди, новини."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="metaKeywords">Meta Keywords</Label>
                <Input
                  id="metaKeywords"
                  value={settings.metaKeywords || ''}
                  onChange={(e) => updateField('metaKeywords', e.target.value)}
                  placeholder="баскетбол, 3x3, федерація, україна, турніри, команди"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
