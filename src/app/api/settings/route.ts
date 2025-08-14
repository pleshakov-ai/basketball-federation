import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Отримуємо налаштування сайту
    const settings = await prisma.siteSettings.findFirst()
    
    if (!settings) {
      // Якщо налаштування не існують, повертаємо дефолтні
      return NextResponse.json({
        siteName: 'Баскетбольна Федерація України',
        siteDescription: 'Розвиваємо 3x3 баскетбол в Україні, організовуємо турніри, підтримуємо спортсменів та популяризуємо цей динамічний вид спорту.',
        contactEmail: 'info@basketball.ua',
        contactPhone: '+380 44 123 45 67',
        contactAddress: 'м. Київ, вул. Спортивна, 1',
        facebookUrl: '',
        instagramUrl: '',
        twitterUrl: '',
        newsletterEnabled: true,
        partnersSectionEnabled: true
      })
    }

    // Повертаємо тільки публічні поля
    return NextResponse.json({
      siteName: settings.siteName,
      siteDescription: settings.siteDescription,
      contactEmail: settings.contactEmail,
      contactPhone: settings.contactPhone,
      contactAddress: settings.contactAddress,
      facebookUrl: settings.facebookUrl,
      instagramUrl: settings.instagramUrl,
      twitterUrl: settings.twitterUrl,
      newsletterEnabled: settings.newsletterEnabled,
      partnersSectionEnabled: settings.partnersSectionEnabled
    })
  } catch (error) {
    console.error('Помилка отримання налаштувань:', error)
    
    // У випадку помилки повертаємо дефолтні налаштування
    return NextResponse.json({
      siteName: 'Баскетбольна Федерація України',
      siteDescription: 'Розвиваємо 3x3 баскетбол в Україні, організовуємо турніри, підтримуємо спортсменів та популяризуємо цей динамічний вид спорту.',
      contactEmail: 'info@basketball.ua',
      contactPhone: '+380 44 123 45 67',
      contactAddress: 'м. Київ, вул. Спортивна, 1',
      facebookUrl: '',
      instagramUrl: '',
      twitterUrl: '',
      newsletterEnabled: true,
      partnersSectionEnabled: true
    })
  }
}
