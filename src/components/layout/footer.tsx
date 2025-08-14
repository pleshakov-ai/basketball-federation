"use client"

import Link from "next/link"
import Image from "next/image"
import { Button, Divider } from "@heroui/react"
import { MailIcon, PhoneIcon, MapPinIcon, FacebookIcon, InstagramIcon, TwitterIcon } from "lucide-react"
import { useEffect, useState } from "react"

interface SiteSettings {
  siteName: string
  siteDescription: string | null
  contactEmail: string
  contactPhone: string
  contactAddress: string
  facebookUrl: string | null
  instagramUrl: string | null
  twitterUrl: string | null
  newsletterEnabled: boolean
}

export function Footer() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(() => {
        // Якщо не вдалося завантажити налаштування, використовуємо дефолтні
        setSettings({
          siteName: 'Баскетбольна Федерація України',
          siteDescription: 'Розвиваємо 3x3 баскетбол в Україні, організовуємо турніри, підтримуємо спортсменів та популяризуємо цей динамічний вид спорту.',
          contactEmail: 'info@basketball.ua',
          contactPhone: '+380 44 123 45 67',
          contactAddress: 'м. Київ, вул. Спортивна, 1',
          facebookUrl: '',
          instagramUrl: '',
          twitterUrl: '',
          newsletterEnabled: true
        })
      })
  }, [])

  if (!settings) {
    return null // Показуємо футер тільки після завантаження налаштувань
  }

  return (
    <footer className="relative mt-auto overflow-hidden">
      <div className="fiba-gradient-reverse">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="basketball-pattern absolute inset-0 opacity-10"></div>
        
        <div className="max-w-screen-xl mx-auto px-6 py-16 relative z-10 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Logo & Description */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-4 mb-6">
                <Image
                  src="/logo.png"
                  alt="Basketball Federation Logo"
                  width={60}
                  height={60}
                  className="rounded-lg"
                />
                <div>
                  <h3 className="font-bold text-2xl">
                    {settings.siteName}
                  </h3>
                  <p className="text-secondary font-semibold">
                    3x3 Basketball • Офіційний сайт
                  </p>
                </div>
              </div>
              <p className="opacity-90 leading-relaxed text-lg mb-6">
                {settings.siteDescription}
              </p>
              
              {/* Social Media */}
              <div className="flex space-x-4">
                {settings.facebookUrl && (
                  <Button
                    isIconOnly
                    variant="ghost"
                    className="text-white hover:text-secondary"
                    size="sm"
                    as="a"
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FacebookIcon size={20} />
                  </Button>
                )}
                {settings.instagramUrl && (
                  <Button
                    isIconOnly
                    variant="ghost"
                    className="text-white hover:text-secondary"
                    size="sm"
                    as="a"
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <InstagramIcon size={20} />
                  </Button>
                )}
                {settings.twitterUrl && (
                  <Button
                    isIconOnly
                    variant="ghost"
                    className="text-white hover:text-secondary"
                    size="sm"
                    as="a"
                    href={settings.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <TwitterIcon size={20} />
                  </Button>
                )}
              </div>
            </div>
            
            {/* Navigation */}
            <div>
              <h4 className="font-bold mb-6 text-xl">Навігація</h4>
              <ul className="space-y-3">
                <li>
                  <Link 
                    href="/news" 
                    className="opacity-90 hover:opacity-100 hover:text-secondary transition-all text-lg"
                  >
                    Новини
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/championships" 
                    className="opacity-90 hover:opacity-100 hover:text-secondary transition-all text-lg"
                  >
                    Чемпіонати
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/teams" 
                    className="opacity-90 hover:opacity-100 hover:text-secondary transition-all text-lg"
                  >
                    Команди
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/schedule" 
                    className="opacity-90 hover:opacity-100 hover:text-secondary transition-all text-lg"
                  >
                    Розклад
                  </Link>
                </li>
              </ul>
            </div>
            
            {/* Contact Info */}
            <div>
              <h4 className="font-bold mb-6 text-xl">Контакти</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MailIcon size={20} className="text-secondary" />
                  <span className="text-lg">{settings.contactEmail}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <PhoneIcon size={20} className="text-secondary" />
                  <span className="text-lg">{settings.contactPhone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPinIcon size={20} className="text-secondary" />
                  <span className="text-lg">{settings.contactAddress}</span>
                </div>
              </div>
              
              {/* Newsletter */}
              {settings.newsletterEnabled && (
                <div className="mt-6">
                  <h5 className="font-semibold mb-3">Підписка на новини</h5>
                  <div className="flex space-x-2">
                    <input
                      type="email"
                      placeholder="Ваш email"
                      className="flex-1 px-3 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-secondary"
                    />
                    <Button color="secondary" size="sm">
                      Підписатись
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <Divider className="border-white/20 mb-8" />
          
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <p className="opacity-80 text-lg mb-4 md:mb-0">
              &copy; 2024 {settings.siteName}. Всі права захищені.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="opacity-80 hover:opacity-100 hover:text-secondary transition-all">
                Політика конфіденційності
              </Link>
              <Link href="/terms" className="opacity-80 hover:opacity-100 hover:text-secondary transition-all">
                Умови використання
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
