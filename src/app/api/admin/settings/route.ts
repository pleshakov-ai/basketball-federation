import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Отримуємо перші налаштування (зазвичай буде тільки один запис)
    const settings = await prisma.siteSettings.findFirst()
    
    if (!settings) {
      // Якщо налаштування не існують, створюємо дефолтні
      const defaultSettings = await prisma.siteSettings.create({
        data: {
          siteName: 'Баскетбольна Федерація України',
          siteDescription: 'Розвиваємо 3x3 баскетбол в Україні, організовуємо турніри, підтримуємо спортсменів та популяризуємо цей динамічний вид спорту.',
          contactEmail: 'info@basketball.ua',
          contactPhone: '+380 44 123 45 67',
          contactAddress: 'м. Київ, вул. Спортивна, 1',
          newsletterEnabled: true,
          partnersSectionEnabled: true,
          metaTitle: 'Баскетбольна Федерація України - 3x3 Basketball',
          metaDescription: 'Офіційний сайт Баскетбольної Федерації України. 3x3 баскетбол, турніри, команди, новини.',
          metaKeywords: 'баскетбол, 3x3, федерація, україна, турніри, команди'
        }
      })
      return NextResponse.json(defaultSettings)
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Помилка отримання налаштувань:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    
    // Валідація обов'язкових полів
    if (!body.siteName || !body.contactEmail || !body.contactPhone || !body.contactAddress) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Отримуємо існуючі налаштування
    const existingSettings = await prisma.siteSettings.findFirst()
    
    let settings
    if (existingSettings) {
      // Оновлюємо існуючі налаштування
      settings = await prisma.siteSettings.update({
        where: { id: existingSettings.id },
        data: {
          siteName: body.siteName,
          siteDescription: body.siteDescription,
          contactEmail: body.contactEmail,
          contactPhone: body.contactPhone,
          contactAddress: body.contactAddress,
          facebookUrl: body.facebookUrl,
          instagramUrl: body.instagramUrl,
          twitterUrl: body.twitterUrl,
          newsletterEnabled: body.newsletterEnabled,
          partnersSectionEnabled: body.partnersSectionEnabled,
          metaTitle: body.metaTitle,
          metaDescription: body.metaDescription,
          metaKeywords: body.metaKeywords
        }
      })
    } else {
      // Створюємо нові налаштування
      settings = await prisma.siteSettings.create({
        data: {
          siteName: body.siteName,
          siteDescription: body.siteDescription,
          contactEmail: body.contactEmail,
          contactPhone: body.contactPhone,
          contactAddress: body.contactAddress,
          facebookUrl: body.facebookUrl,
          instagramUrl: body.instagramUrl,
          twitterUrl: body.twitterUrl,
          newsletterEnabled: body.newsletterEnabled,
          partnersSectionEnabled: body.partnersSectionEnabled,
          metaTitle: body.metaTitle,
          metaDescription: body.metaDescription,
          metaKeywords: body.metaKeywords
        }
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Помилка збереження налаштувань:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
