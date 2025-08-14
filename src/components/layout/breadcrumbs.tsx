"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRightIcon, HomeIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { BreadcrumbData } from "@/lib/breadcrumbs"

interface BreadcrumbItem {
  name: string
  href: string
  isCurrent?: boolean
}

export function Breadcrumbs() {
  const pathname = usePathname()
  const [breadcrumbData, setBreadcrumbData] = useState<BreadcrumbData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  
  useEffect(() => {
    // Не показуємо хлібні крошки на головній сторінці
    if (pathname === "/") {
      return
    }

    const fetchBreadcrumbData = async () => {
      try {
        const response = await fetch(`/api/breadcrumbs?pathname=${encodeURIComponent(pathname)}`)
        if (response.ok) {
          const data = await response.json()
          setBreadcrumbData(data)
        }
      } catch (error) {
        console.error("Error fetching breadcrumb data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchBreadcrumbData()
  }, [pathname])

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const segments = pathname.split("/").filter(Boolean)
    const breadcrumbs: BreadcrumbItem[] = []
    
    let currentPath = ""
    const isAdminPath = segments[0] === "admin"
    
    segments.forEach((segment, index) => {
      currentPath += `/${segment}`
      
      // Переводимо сегменти на українську мову
      let name = segment
      
      // Мапінг для перекладу сегментів
      const segmentTranslations: Record<string, string> = {
        "news": "Новини",
        "championships": "Чемпіонати",
        "teams": "Команди",
        "schedule": "Розклад",
        "stats": "Статистика",
        "games": "Ігри",
        "admin": "Адміністрування",
        "edit": "Редагування",
        "new": "Створити",
        "auth": "Авторизація",
        "signin": "Вхід",
        "api": "API",
        "upload": "Завантаження",
        "nextauth": "NextAuth",
        "route": "Маршрут"
      }
      
      // Для адмін-шляхів пропускаємо перший сегмент "admin", оскільки він вже показаний як кореневий
      if (isAdminPath && segment === "admin") {
        return
      }
      
      // Пропускаємо системні сегменти, які не потрібні в хлібних крошках
      if (["edit", "new", "stats"].includes(segment)) {
        return
      }
      
      // Перевіряємо чи є дані для цього сегмента
      const breadcrumbItem = breadcrumbData.find(item => item.id === segment)
      if (breadcrumbItem) {
        name = breadcrumbItem.name
      } else if (/^[a-z0-9]{25}$/.test(segment) || /^\d+$/.test(segment)) {
        // Якщо це ID але немає даних, показуємо "Завантаження..." під час завантаження
        name = isLoading ? "Завантаження..." : segment
      } else if (segmentTranslations[segment]) {
        name = segmentTranslations[segment]
      } else {
        // Капіталізуємо першу літеру для невідомих сегментів
        name = segment.charAt(0).toUpperCase() + segment.slice(1)
      }
      
      breadcrumbs.push({
        name,
        href: currentPath,
        isCurrent: index === segments.length - 1 && !["edit", "new", "stats"].includes(segments[segments.length - 1])
      })
    })
    
    return breadcrumbs
  }

  // Не показуємо хлібні крошки на головній сторінці
  if (pathname === "/") {
    return null
  }

  const breadcrumbs = generateBreadcrumbs()
  const isAdminPath = pathname.startsWith("/admin")

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-screen-xl mx-auto px-4 py-3">
        <ol className="flex items-center space-x-2 text-sm">
          <li>
            <Link
              href={isAdminPath ? "/admin" : "/"}
              className="flex items-center text-gray-500 hover:text-primary transition-colors"
            >
              <HomeIcon size={16} className="mr-1" />
              {isAdminPath ? "Адміністрування" : "Головна"}
            </Link>
          </li>
          
          {breadcrumbs.map((breadcrumb, index) => (
            <li key={breadcrumb.href} className="flex items-center">
              <ChevronRightIcon size={16} className="text-gray-400 mx-2" />
              {index === breadcrumbs.length - 1 ? (
                <span className="text-gray-900 dark:text-gray-100 font-medium">
                  {breadcrumb.name}
                </span>
              ) : (
                <Link
                  href={breadcrumb.href}
                  className="text-gray-500 hover:text-primary transition-colors"
                >
                  {breadcrumb.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
