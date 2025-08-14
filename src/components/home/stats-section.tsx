"use client"

import { CalendarIcon, TrophyIcon, UsersIcon, PlayIcon } from "lucide-react"

export function StatsSection() {
  return (
    <section className="mb-20">
      <div className="fiba-gradient rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="basketball-pattern absolute inset-0 opacity-10"></div>
        
        <div className="relative z-10">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Статистика сезону 2024</h2>
            <p className="text-xl opacity-90">Наші досягнення в цифрах</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="stats-counter rounded-2xl p-6 text-center animate-scale-in">
              <TrophyIcon size={40} className="mx-auto mb-4 text-secondary" />
              <div className="text-4xl font-black mb-2">24</div>
              <div className="text-sm opacity-90 font-medium">Команд у чемпіонаті</div>
            </div>
            
            <div className="stats-counter rounded-2xl p-6 text-center animate-scale-in" style={{animationDelay: '0.1s'}}>
              <PlayIcon size={40} className="mx-auto mb-4 text-secondary" />
              <div className="text-4xl font-black mb-2">156</div>
              <div className="text-sm opacity-90 font-medium">Зіграних ігор</div>
            </div>
            
            <div className="stats-counter rounded-2xl p-6 text-center animate-scale-in" style={{animationDelay: '0.2s'}}>
              <UsersIcon size={40} className="mx-auto mb-4 text-secondary" />
              <div className="text-4xl font-black mb-2">320</div>
              <div className="text-sm opacity-90 font-medium">Активних гравців</div>
            </div>
            
            <div className="stats-counter rounded-2xl p-6 text-center animate-scale-in" style={{animationDelay: '0.3s'}}>
              <CalendarIcon size={40} className="mx-auto mb-4 text-secondary" />
              <div className="text-4xl font-black mb-2">12</div>
              <div className="text-sm opacity-90 font-medium">Турнірів проведено</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
