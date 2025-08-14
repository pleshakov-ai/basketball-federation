import { prisma } from "@/lib/prisma"

export default async function Partners() {
	try {
		// Перевіряємо налаштування сайту
		const siteSettings = await prisma.siteSettings.findFirst()
		
		// Якщо розділ партнерів вимкнений, не показуємо компонент
		if (siteSettings && !siteSettings.partnersSectionEnabled) {
			return null
		}

		const partners = await prisma.partner.findMany({
			where: { active: true },
			orderBy: { order: "asc" },
		})

		if (partners.length === 0) return null

		return (
			<section className="py-20">
				<hr className="border-gray-200 dark:border-gray-700 mb-16" />
				
				<div className="text-center mb-12 animate-fade-in">
					<h2 className="text-4xl font-bold text-gradient mb-4">Наші партнери</h2>
					<p className="text-gray-600 dark:text-gray-400 text-lg">
						Разом розвиваємо 3x3 баскетбол в Україні
					</p>
				</div>
				
				<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
					{partners.map((partner, index) => (
						<div 
							key={partner.id}
							className="card-hover-effect bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-700/50 cursor-pointer"
							style={{ animationDelay: `${index * 0.1}s` }}
						>
							<div className="p-6 flex items-center justify-center">
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img 
									src={partner.logoUrl} 
									alt={partner.name}
									className="max-h-16 max-w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
								/>
							</div>
						</div>
					))}
				</div>
				
				<div className="text-center mt-12">
					<p className="text-gray-600 dark:text-gray-400">
						Хочете стати нашим партнером? 
						<a href="mailto:info@basketball.ua" className="text-fiba-navy-900 hover:text-fiba-orange-500 transition-colors ml-2">
							Зв&apos;яжіться з нами
						</a>
					</p>
				</div>
			</section>
		)
	} catch {
		return null
	}
}