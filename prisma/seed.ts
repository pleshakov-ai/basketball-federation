import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Створення тестового користувача-адміністратора (або отримання існуючого)
  let adminUser = await prisma.user.findUnique({
    where: { email: 'admin@basketball.ua' }
  })
  
  if (!adminUser) {
    adminUser = await prisma.user.create({
      data: {
        email: 'admin@basketball.ua',
        name: 'Адміністратор',
        role: 'ADMIN',
      },
    })
  }

  // Створення тестових партнерів
  const partners = [
    {
      name: 'Nike Ukraine',
      logoUrl: '/partners/nike.png',
      websiteUrl: 'https://nike.com/ua',
      description: 'Офіційний партнер з екіпірування',
    },
    {
      name: 'Spalding',
      logoUrl: '/partners/spalding.png',
      websiteUrl: 'https://spalding.com',
      description: 'Офіційні м\'ячі чемпіонату',
    },
    {
      name: 'Київський спорткомплекс',
      logoUrl: '/partners/kyiv-sport.png',
      websiteUrl: 'https://kyiv-sport.gov.ua',
      description: 'Офіційна арена чемпіонату',
    },
  ]

  for (const partner of partners) {
    try {
      await prisma.partner.create({
        data: partner,
      })
    } catch (error) {
      // Партнер вже існує, пропускаємо
      console.log(`Partner ${partner.name} already exists`)
    }
  }

  // Створення тестового чемпіонату
  let championship = await prisma.championship.findUnique({
    where: { slug: 'ukrainian-championship-2024' }
  })
  
  if (!championship) {
    championship = await prisma.championship.create({
      data: {
        name: 'Чемпіонат України 2024',
        slug: 'ukrainian-championship-2024',
        description: 'Головний чемпіонат України з баскетболу',
        season: '2024-2025',
        status: 'ACTIVE',
        startDate: new Date('2024-10-01'),
        endDate: new Date('2025-05-31'),
      },
    })
  }

  // Створення тестових команд
  const teams = [
    {
      name: 'БК Київ',
      slug: 'bc-kyiv',
      city: 'Київ',
      description: 'Київський баскетбольний клуб',
      founded: 1995,
    },
    {
      name: 'БК Дніпро',
      slug: 'bc-dnipro',
      city: 'Дніпро',
      description: 'Дніпровський баскетбольний клуб',
      founded: 1992,
    },
    {
      name: 'БК Львів',
      slug: 'bc-lviv',
      city: 'Львів',
      description: 'Львівський баскетбольний клуб',
      founded: 1998,
    },
    {
      name: 'БК Харків',
      slug: 'bc-kharkiv',
      city: 'Харків',
      description: 'Харківський баскетбольний клуб',
      founded: 1990,
    },
  ]

  const createdTeams = []
  for (const team of teams) {
    let createdTeam = await prisma.team.findUnique({
      where: { slug: team.slug }
    })
    
    if (!createdTeam) {
      try {
        createdTeam = await prisma.team.create({
          data: team,
        })
      } catch (error) {
        console.log(`Team ${team.name} already exists`)
        createdTeam = await prisma.team.findUnique({
          where: { slug: team.slug }
        })
      }
    }
    
    if (createdTeam) {
      createdTeams.push(createdTeam)

      // Додавання команди до чемпіонату (якщо ще не додана)
      try {
        await prisma.championshipTeam.create({
          data: {
            championshipId: championship.id,
            teamId: createdTeam.id,
          },
        })
      } catch (error) {
        // Команда вже додана до чемпіонату
        console.log(`Team ${createdTeam.name} already in championship`)
      }
    }
  }

  // Створення тестових новин
  const news = [
    {
      title: 'Старт нового сезону чемпіонату України',
      slug: 'start-novogo-sezonu-chempionatu-ukrainy',
      content: 'Новий сезон чемпіонату України з баскетболу стартує вже цього тижня. Участь візьмуть 12 найсильніших команд країни.',
      excerpt: 'Новий сезон чемпіонату України з баскетболу стартує вже цього тижня...',
      published: true,
      featured: true,
      publishedAt: new Date(),
      authorId: adminUser.id,
    },
    {
      title: 'Збірна України готується до відбіркових ігор',
      slug: 'zbirna-ukrainy-gotuyetsya-do-vidbirkovyh-igor',
      content: 'Національна збірна України розпочала підготовку до відбіркових ігор чемпіонату Європи.',
      excerpt: 'Національна збірна України розпочала підготовку до відбіркових ігор...',
      published: true,
      featured: false,
      publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // вчора
      authorId: adminUser.id,
    },
    {
      title: 'Юнацька ліга: підсумки першого туру',
      slug: 'yunacka-liga-pidsumky-pershogo-turu',
      content: 'Завершився перший тур юнацької ліги з баскетболу. Найкращими гравцями туру стали...',
      excerpt: 'Завершився перший тур юнацької ліги з баскетболу...',
      published: true,
      featured: false,
      publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // позавчора
      authorId: adminUser.id,
    },
    {
      title: 'ВЮБЛ серед юнаків 2012 року народження',
      slug: 'vyubl-sered-yunakiv-2012-roku-narodzhennya',
      content: `
        <h2>Всеукраїнська юнацька баскетбольна ліга серед юнаків 2012 року народження</h2>
        
        <p>У місті Києві завершився турнір Всеукраїнської юнацької баскетбольної ліги серед юнаків 2012 року народження. У змаганнях взяли участь 16 команд з різних регіонів України.</p>
        
        <h3>Результати фінальних ігор:</h3>
        <ul>
          <li><strong>1 місце:</strong> БК "Динамо" Київ</li>
          <li><strong>2 місце:</strong> БК "Хімік" Южне</li>
          <li><strong>3 місце:</strong> БК "Будівельник" Київ</li>
        </ul>
        
        <h3>Найкращі гравці турніру:</h3>
        <ul>
          <li><strong>MVP:</strong> Іван Петренко (БК "Динамо" Київ)</li>
          <li><strong>Найкращий бомбардир:</strong> Олександр Коваль (БК "Хімік" Южне)</li>
          <li><strong>Найкращий захисник:</strong> Михайло Сидоренко (БК "Будівельник" Київ)</li>
        </ul>
        
        <p>Турнір показав високий рівень підготовки юних баскетболістів та свідчить про розвиток баскетболу в Україні. Всі учасники отримали цінний досвід та мотивацію для подальшого розвитку.</p>
        
        <p>Наступний турнір ВЮБЛ серед юнаків 2012 року народження запланований на весну 2025 року.</p>
      `,
      excerpt: 'У місті Києві завершився турнір Всеукраїнської юнацької баскетбольної ліги серед юнаків 2012 року народження...',
      published: true,
      featured: true,
      publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 дні тому
      authorId: adminUser.id,
    },
  ]

  for (const newsItem of news) {
    try {
      await prisma.news.create({
        data: newsItem,
      })
    } catch (error) {
      // Новина вже існує, оновлюємо її
      console.log(`News ${newsItem.slug} already exists, updating...`)
      await prisma.news.update({
        where: { slug: newsItem.slug },
        data: newsItem,
      })
    }
  }

  console.log('Seed data created successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
