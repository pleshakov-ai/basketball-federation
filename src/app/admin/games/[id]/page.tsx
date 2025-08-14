import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"

export default async function GameDetailPage({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params
	const session = await getServerSession(authOptions)
	if (!session || session.user.role !== "ADMIN") {
		redirect("/auth/signin")
	}

	// Отримуємо гру з усіма зв'язками
	const game = await prisma.game.findUnique({
		where: { id },
		include: {
			championship: true,
			homeTeam: true,
			awayTeam: true,
			playerStats: {
				include: {
					player: {
						include: {
							team: true
						}
					}
				}
			}
		}
	})

	if (!game) {
		notFound()
	}

	const getStatusColor = (status: string) => {
		switch (status) {
			case "LIVE": return "destructive"
			case "FINISHED": return "secondary"
			case "SCHEDULED": return "default"
			case "POSTPONED": return "outline"
			case "CANCELLED": return "destructive"
			default: return "outline"
		}
	}

	const getStatusText = (status: string) => {
		switch (status) {
			case "LIVE": return "НАЖИВО"
			case "FINISHED": return "Завершено"
			case "SCHEDULED": return "Заплановано"
			case "POSTPONED": return "Перенесено"
			case "CANCELLED": return "Скасовано"
			default: return status
		}
	}

	// Групуємо статистику по командах
	const homeStats = game.playerStats.filter(stat => stat.player.teamId === game.homeTeamId)
	const awayStats = game.playerStats.filter(stat => stat.player.teamId === game.awayTeamId)

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
			<div className="max-w-7xl mx-auto px-4 py-8">
				<div className="flex items-center justify-between mb-8">
					<div>
						<h1 className="text-4xl font-bold text-gray-900 mb-2">Деталі гри</h1>
						<p className="text-lg text-gray-600">
							{game.homeTeam.name} vs {game.awayTeam.name}
						</p>
					</div>
					<div className="flex items-center gap-3">
						<Link 
							href={`/admin/games/${game.id}/edit`} 
							className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
						>
							Редагувати
						</Link>
						<Link 
							href="/admin/games" 
							className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
						>
							← Назад до списку
						</Link>
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* Основна інформація */}
					<div className="lg:col-span-2 space-y-6">
						{/* Загальна інформація */}
						<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
							<h2 className="text-xl font-semibold text-gray-900 mb-4">Основна інформація</h2>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<div>
									<label className="text-sm font-medium text-gray-500">Чемпіонат</label>
									<p className="text-lg font-medium text-gray-900">{game.championship.name} ({game.championship.season})</p>
								</div>
								<div>
									<label className="text-sm font-medium text-gray-500">Статус</label>
									<div className="mt-1">
										<Badge variant={getStatusColor(game.status)} className="text-sm">
											{getStatusText(game.status)}
										</Badge>
									</div>
								</div>
								<div>
									<label className="text-sm font-medium text-gray-500">Дата та час</label>
									<p className="text-lg font-medium text-gray-900">
										{new Date(game.gameDate).toLocaleString("uk-UA")}
									</p>
								</div>
								<div>
									<label className="text-sm font-medium text-gray-500">Місце проведення</label>
									<p className="text-lg font-medium text-gray-900">
										{game.venue || "Не вказано"}
									</p>
								</div>
							</div>
						</div>

						{/* Рахунок */}
						<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
							<h2 className="text-xl font-semibold text-gray-900 mb-4">Рахунок</h2>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div className="text-center">
									<h3 className="text-lg font-medium text-blue-600 mb-2">{game.homeTeam.name}</h3>
									<div className="text-4xl font-bold text-blue-600">
										{game.homeScore !== null ? game.homeScore : "-"}
									</div>
								</div>
								<div className="text-center">
									<h3 className="text-lg font-medium text-red-600 mb-2">{game.awayTeam.name}</h3>
									<div className="text-4xl font-bold text-red-600">
										{game.awayScore !== null ? game.awayScore : "-"}
									</div>
								</div>
							</div>

							{/* Рахунок по чвертях */}
							{(game.homeQ1 !== null || game.awayQ1 !== null) && (
								<div className="mt-6 pt-6 border-t border-gray-200">
									<h3 className="text-lg font-semibold text-gray-900 mb-4">Рахунок по чвертях</h3>
									<div className="grid grid-cols-5 gap-4 text-center">
										<div className="text-sm font-medium text-gray-500">Чверть</div>
										<div className="text-sm font-medium text-blue-600">Q1</div>
										<div className="text-sm font-medium text-blue-600">Q2</div>
										<div className="text-sm font-medium text-blue-600">Q3</div>
										<div className="text-sm font-medium text-blue-600">Q4</div>
										
										<div className="text-sm font-medium text-gray-500">{game.homeTeam.name}</div>
										<div className="text-lg font-semibold">{game.homeQ1 || "-"}</div>
										<div className="text-lg font-semibold">{game.homeQ2 || "-"}</div>
										<div className="text-lg font-semibold">{game.homeQ3 || "-"}</div>
										<div className="text-lg font-semibold">{game.homeQ4 || "-"}</div>
										
										<div className="text-sm font-medium text-gray-500">{game.awayTeam.name}</div>
										<div className="text-lg font-semibold">{game.awayQ1 || "-"}</div>
										<div className="text-lg font-semibold">{game.awayQ2 || "-"}</div>
										<div className="text-lg font-semibold">{game.awayQ3 || "-"}</div>
										<div className="text-lg font-semibold">{game.awayQ4 || "-"}</div>
									</div>
								</div>
							)}
						</div>

						{/* Статистика гравців */}
						{game.playerStats.length > 0 && (
							<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
								<h2 className="text-xl font-semibold text-gray-900 mb-4">Статистика гравців</h2>
								<div className="space-y-6">
									{/* Домашня команда */}
									<div>
										<h3 className="text-lg font-medium text-blue-600 mb-3">{game.homeTeam.name}</h3>
										<div className="overflow-x-auto">
											<table className="w-full text-sm">
												<thead>
													<tr className="border-b border-gray-200">
														<th className="text-left py-2">Гравець</th>
														<th className="text-center py-2">Очки</th>
														<th className="text-center py-2">Підб.</th>
														<th className="text-center py-2">Передачі</th>
														<th className="text-center py-2">Хв.</th>
													</tr>
												</thead>
												<tbody>
													{homeStats.map((stat) => (
														<tr key={stat.id} className="border-b border-gray-100">
															<td className="py-2">
																<div>
																	<div className="font-medium">{stat.player.firstName} {stat.player.lastName}</div>
																	<div className="text-xs text-gray-500">#{stat.player.number} • {stat.player.position}</div>
																</div>
															</td>
															<td className="text-center py-2 font-medium">{stat.points}</td>
															<td className="text-center py-2">{stat.rebounds}</td>
															<td className="text-center py-2">{stat.assists}</td>
															<td className="text-center py-2">{stat.minutes}</td>
														</tr>
													))}
												</tbody>
											</table>
										</div>
									</div>

									{/* Гостьова команда */}
									<div>
										<h3 className="text-lg font-medium text-red-600 mb-3">{game.awayTeam.name}</h3>
										<div className="overflow-x-auto">
											<table className="w-full text-sm">
												<thead>
													<tr className="border-b border-gray-200">
														<th className="text-left py-2">Гравець</th>
														<th className="text-center py-2">Очки</th>
														<th className="text-center py-2">Підб.</th>
														<th className="text-center py-2">Передачі</th>
														<th className="text-center py-2">Хв.</th>
													</tr>
												</thead>
												<tbody>
													{awayStats.map((stat) => (
														<tr key={stat.id} className="border-b border-gray-100">
															<td className="py-2">
																<div>
																	<div className="font-medium">{stat.player.firstName} {stat.player.lastName}</div>
																	<div className="text-xs text-gray-500">#{stat.player.number} • {stat.player.position}</div>
																</div>
															</td>
															<td className="text-center py-2 font-medium">{stat.points}</td>
															<td className="text-center py-2">{stat.rebounds}</td>
															<td className="text-center py-2">{stat.assists}</td>
															<td className="text-center py-2">{stat.minutes}</td>
														</tr>
													))}
												</tbody>
											</table>
										</div>
									</div>
								</div>
							</div>
						)}
					</div>

					{/* Бічна панель */}
					<div className="space-y-6">
						{/* Швидкі дії */}
						<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
							<h3 className="text-lg font-semibold text-gray-900 mb-4">Швидкі дії</h3>
							<div className="space-y-3">
								<Link 
									href={`/admin/games/${game.id}/stats`}
									className="block w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-center font-medium"
								>
									Редагувати статистику
								</Link>
								<Link 
									href={`/admin/games/${game.id}/edit`}
									className="block w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center font-medium"
								>
									Редагувати гру
								</Link>
							</div>
						</div>

						{/* Інформація про команди */}
						<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
							<h3 className="text-lg font-semibold text-gray-900 mb-4">Команди</h3>
							<div className="space-y-4">
								<div>
									<h4 className="font-medium text-blue-600">{game.homeTeam.name}</h4>
									<p className="text-sm text-gray-600">{game.homeTeam.city}</p>
								</div>
								<div>
									<h4 className="font-medium text-red-600">{game.awayTeam.name}</h4>
									<p className="text-sm text-gray-600">{game.awayTeam.city}</p>
								</div>
							</div>
						</div>

						{/* Метадані */}
						<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
							<h3 className="text-lg font-semibold text-gray-900 mb-4">Метадані</h3>
							<div className="space-y-2 text-sm">
								<div>
									<span className="text-gray-500">ID гри:</span>
									<span className="ml-2 font-mono text-gray-700">{game.id}</span>
								</div>
								<div>
									<span className="text-gray-500">Створено:</span>
									<span className="ml-2 text-gray-700">
										{new Date(game.createdAt).toLocaleDateString("uk-UA")}
									</span>
								</div>
								<div>
									<span className="text-gray-500">Оновлено:</span>
									<span className="ml-2 text-gray-700">
										{new Date(game.updatedAt).toLocaleDateString("uk-UA")}
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
