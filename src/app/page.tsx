import { HeroSection } from "@/components/home/hero-section"
import { NewsSection } from "@/components/home/news-section"
import { StatsSection } from "@/components/home/stats-section"
import Partners from "@/components/partners"

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      
      <div className="container mx-auto px-6 py-16">
        <NewsSection />
        
        <hr className="border-gray-200 dark:border-gray-700 my-16" />
        
        <StatsSection />
        
        <Partners />
      </div>
    </div>
  )
}