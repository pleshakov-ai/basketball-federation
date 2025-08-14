"use client"

import Link from "next/link"
import { Button } from "@heroui/react"
import { TrophyIcon, PlayIcon } from "lucide-react"

export function HeroSection() {
  return (
    <section className="hero-section text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="basketball-pattern absolute inset-0 opacity-20"></div>
      
      <div className="container mx-auto px-6 py-24 md:py-32 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight">
              Баскетбольна Федерація
              <span className="block text-secondary">України</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 opacity-95 leading-relaxed max-w-3xl mx-auto">
              Офіційний сайт баскетбольної федерації України. 
              Розвиваємо 3x3 баскетбол, організовуємо турніри та підтримуємо спортсменів.
            </p>
          </div>
          
          <div className="animate-slide-up flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button
              as={Link}
              href="/news"
              color="secondary"
              size="lg"
              className="font-semibold text-lg px-8 py-6 shadow-2xl"
              startContent={<PlayIcon size={20} />}
            >
              Останні новини
            </Button>
            <Button
              as={Link}
              href="/championships"
              variant="bordered"
              size="lg"
              className="font-semibold text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary shadow-2xl"
              startContent={<TrophyIcon size={20} />}
            >
              Чемпіонати
            </Button>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 fill-current text-background">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  )
}
