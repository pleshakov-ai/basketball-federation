import { prisma } from "./prisma"

export interface BreadcrumbData {
  id: string
  name: string
  slug?: string
}

export async function getBreadcrumbData(pathname: string): Promise<BreadcrumbData[]> {
  const segments = pathname.split("/").filter(Boolean)
  const breadcrumbData: BreadcrumbData[] = []
  
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i]
    
    // Пропускаємо системні сегменти
    if (["admin", "edit", "new", "stats", "api", "auth", "signin", "upload", "nextauth", "route"].includes(segment)) {
      continue
    }
    
    // Перевіряємо чи це ID (cuid формат або число)
    if (/^[a-z0-9]{25}$/.test(segment) || /^\d+$/.test(segment)) {
      try {
        // Спробуємо знайти об'єкт в базі даних
        let data: BreadcrumbData | null = null
        
        // Перевіряємо контекст на основі попередніх сегментів
        const context = segments.slice(0, i)
        
        if (context.includes("news")) {
          const news = await prisma.news.findUnique({
            where: { id: segment },
            select: { id: true, title: true, slug: true }
          })
          if (news) data = { id: news.id, name: news.title, slug: news.slug }
        } else if (context.includes("teams")) {
          const team = await prisma.team.findUnique({
            where: { id: segment },
            select: { id: true, name: true, slug: true }
          })
          if (team) data = { id: team.id, name: team.name, slug: team.slug }
        } else if (context.includes("championships")) {
          const championship = await prisma.championship.findUnique({
            where: { id: segment },
            select: { id: true, name: true, slug: true }
          })
          if (championship) data = { id: championship.id, name: championship.name, slug: championship.slug }
        } else if (context.includes("games")) {
          const game = await prisma.game.findUnique({
            where: { id: segment },
            select: { 
              id: true,
              homeTeam: { select: { name: true } },
              awayTeam: { select: { name: true } },
              gameDate: true
            }
          })
          if (game) {
            const gameName = `${game.homeTeam.name} vs ${game.awayTeam.name}`
            data = { id: game.id, name: gameName }
          }
        }
        
        if (data) {
          breadcrumbData.push(data)
        }
      } catch (error) {
        console.error(`Error fetching breadcrumb data for segment ${segment}:`, error)
      }
    }
  }
  
  return breadcrumbData
}
