import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function AdminIndex() {
	const session = await getServerSession(authOptions)
	if (!session || session.user.role !== "ADMIN") {
		redirect("/auth/signin")
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
			<div className="max-w-7xl mx-auto px-4 py-8">
				<div className="mb-8">
					<h1 className="text-4xl font-bold text-gray-900 mb-2">Адміністрування</h1>
					<p className="text-lg text-gray-600">Керування контентом та налаштуваннями сайту</p>
				</div>
				
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-shadow">
						<div className="flex items-center mb-4">
							<div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
								<span className="text-2xl">📰</span>
							</div>
							<h2 className="text-xl font-semibold text-gray-900">Контент</h2>
						</div>
						<ul className="space-y-3">
							<li>
								<Link 
									className="flex items-center text-blue-600 hover:text-blue-800 hover:underline transition-colors" 
									href="/admin/news"
								>
									<span className="mr-2">→</span>
									Керування новинами
								</Link>
							</li>
						</ul>
					</div>
					
					<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-shadow">
						<div className="flex items-center mb-4">
							<div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
								<span className="text-2xl">🏀</span>
							</div>
							<h2 className="text-xl font-semibold text-gray-900">Спорт</h2>
						</div>
						<ul className="space-y-3">
							<li>
								<Link 
									className="flex items-center text-blue-600 hover:text-blue-800 hover:underline transition-colors" 
									href="/admin/teams"
								>
									<span className="mr-2">→</span>
									Керування командами
								</Link>
							</li>
							<li>
								<Link 
									className="flex items-center text-blue-600 hover:text-blue-800 hover:underline transition-colors" 
									href="/admin/games"
								>
									<span className="mr-2">→</span>
									Планування ігор
								</Link>
							</li>
						</ul>
					</div>
					
					<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-shadow">
						<div className="flex items-center mb-4">
							<div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
								<span className="text-2xl">📊</span>
							</div>
							<h2 className="text-xl font-semibold text-gray-900">Статистика</h2>
						</div>
						<ul className="space-y-3">
							<li className="text-gray-600">
								Результати ігор
								<span className="text-xs text-gray-400 block ml-4">Етап 4</span>
							</li>
							<li className="text-gray-600">
								AI парсинг PDF
								<span className="text-xs text-gray-400 block ml-4">Етап 5</span>
							</li>
						</ul>
					</div>
					
					<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-shadow">
						<div className="flex items-center mb-4">
							<div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
								<span className="text-2xl">⚙️</span>
							</div>
							<h2 className="text-xl font-semibold text-gray-900">Налаштування</h2>
						</div>
						<ul className="space-y-3">
							<li>
								<Link 
									className="flex items-center text-blue-600 hover:text-blue-800 hover:underline transition-colors" 
									href="/admin/general"
								>
									<span className="mr-2">→</span>
									Загальні налаштування
								</Link>
							</li>
							<li>
								<Link 
									className="flex items-center text-blue-600 hover:text-blue-800 hover:underline transition-colors" 
									href="/admin/partners"
								>
									<span className="mr-2">→</span>
									Керування партнерами
								</Link>
							</li>
						</ul>
					</div>
				</div>
				
				{/* Quick Stats */}
				<div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
					<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
						<div className="text-2xl font-bold text-blue-600">12</div>
						<div className="text-sm text-gray-600">Активних команд</div>
					</div>
					<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
						<div className="text-2xl font-bold text-green-600">8</div>
						<div className="text-sm text-gray-600">Запланованих ігор</div>
					</div>
					<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
						<div className="text-2xl font-bold text-purple-600">24</div>
						<div className="text-sm text-gray-600">Опублікованих новин</div>
					</div>
					<div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
						<div className="text-2xl font-bold text-orange-600">156</div>
						<div className="text-sm text-gray-600">Загальних гравців</div>
					</div>
				</div>
			</div>
		</div>
	)
}


