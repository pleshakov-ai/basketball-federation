import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { notFound } from "next/navigation"

async function updateGame(formData: FormData) {
	"use server"
	const id = String(formData.get("id"))
	const championshipId = String(formData.get("championshipId") || "")
	const homeTeamId = String(formData.get("homeTeamId") || "")
	const awayTeamId = String(formData.get("awayTeamId") || "")
	const gameDate = new Date(String(formData.get("gameDate") || ""))
	const venue = String(formData.get("venue") || "")
	const status = String(formData.get("status") || "SCHEDULED")
	
	// Рахунок
	const homeScore = formData.get("homeScore") ? parseInt(String(formData.get("homeScore"))) : null
	const awayScore = formData.get("awayScore") ? parseInt(String(formData.get("awayScore"))) : null
	
	// Рахунок по чвертях
	const homeQ1 = formData.get("homeQ1") ? parseInt(String(formData.get("homeQ1"))) : null
	const awayQ1 = formData.get("awayQ1") ? parseInt(String(formData.get("awayQ1"))) : null
	const homeQ2 = formData.get("homeQ2") ? parseInt(String(formData.get("homeQ2"))) : null
	const awayQ2 = formData.get("awayQ2") ? parseInt(String(formData.get("awayQ2"))) : null
	const homeQ3 = formData.get("homeQ3") ? parseInt(String(formData.get("homeQ3"))) : null
	const awayQ3 = formData.get("awayQ3") ? parseInt(String(formData.get("awayQ3"))) : null
	const homeQ4 = formData.get("homeQ4") ? parseInt(String(formData.get("homeQ4"))) : null
	const awayQ4 = formData.get("awayQ4") ? parseInt(String(formData.get("awayQ4"))) : null

	await prisma.game.update({
		where: { id },
		data: { 
			championshipId, 
			homeTeamId, 
			awayTeamId, 
			gameDate, 
			venue: venue || null,
			status: status as "SCHEDULED" | "LIVE" | "FINISHED" | "POSTPONED" | "CANCELLED",
			homeScore,
			awayScore,
			homeQ1,
			awayQ1,
			homeQ2,
			awayQ2,
			homeQ3,
			awayQ3,
			homeQ4,
			awayQ4
		}
	})

	revalidatePath("/schedule")
	revalidatePath("/admin/games")
	return redirect("/admin/games")
}

export default async function EditGamePage({ params }: { params: Promise<{ id: string }> }) {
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
			awayTeam: true
		}
	})

	if (!game) {
		notFound()
	}

	const [championships, teams] = await Promise.all([
		prisma.championship.findMany({ orderBy: { name: "asc" } }),
		prisma.team.findMany({ where: { active: true }, orderBy: { name: "asc" } })
	])

	// Форматуємо дату для datetime-local input
	const gameDateFormatted = new Date(game.gameDate)
		.toISOString()
		.slice(0, 16)

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
			<div className="max-w-4xl mx-auto px-4 py-8">
				<div className="flex items-center justify-between mb-8">
					<div>
						<h1 className="text-4xl font-bold text-gray-900 mb-2">Редагувати гру</h1>
						<p className="text-lg text-gray-600">
							{game.homeTeam.name} vs {game.awayTeam.name}
						</p>
					</div>
					<Link 
						href="/admin/games" 
						className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
					>
						← Назад до списку
					</Link>
				</div>
				
				<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
					<form action={updateGame} className="space-y-6">
						<input type="hidden" name="id" value={game.id} />
						
						{/* Основна інформація */}
						<div className="space-y-4">
							<h2 className="text-xl font-semibold text-gray-900 mb-4">Основна інформація</h2>
							
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Чемпіонат</label>
								<select 
									name="championshipId" 
									defaultValue={game.championshipId}
									className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
									required
								>
									{championships.map((champ) => (
										<option key={champ.id} value={champ.id}>
											{champ.name} ({champ.season})
										</option>
									))}
								</select>
							</div>
							
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Домашня команда</label>
									<select 
										name="homeTeamId" 
										defaultValue={game.homeTeamId}
										className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
										required
									>
										{teams.map((team) => (
											<option key={team.id} value={team.id}>
												{team.name}
											</option>
										))}
									</select>
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Гостьова команда</label>
									<select 
										name="awayTeamId" 
										defaultValue={game.awayTeamId}
										className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
										required
									>
										{teams.map((team) => (
											<option key={team.id} value={team.id}>
												{team.name}
											</option>
										))}
									</select>
								</div>
							</div>
							
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Дата та час гри</label>
								<input 
									name="gameDate" 
									type="datetime-local" 
									defaultValue={gameDateFormatted}
									className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
									required 
								/>
							</div>
							
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Місце проведення</label>
								<input 
									name="venue" 
									defaultValue={game.venue || ""}
									className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
									placeholder="Спортзал, арена" 
								/>
							</div>
							
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">Статус</label>
								<select 
									name="status" 
									defaultValue={game.status}
									className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
								>
									<option value="SCHEDULED">Заплановано</option>
									<option value="LIVE">Наживо</option>
									<option value="FINISHED">Завершено</option>
									<option value="POSTPONED">Перенесено</option>
									<option value="CANCELLED">Скасовано</option>
								</select>
							</div>
						</div>

						{/* Рахунок */}
						<div className="space-y-4 pt-6 border-t border-gray-200">
							<h2 className="text-xl font-semibold text-gray-900 mb-4">Рахунок</h2>
							
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Рахунок домашньої команди</label>
									<input 
										name="homeScore" 
										type="number" 
										min="0"
										defaultValue={game.homeScore || ""}
										className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
									/>
								</div>
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">Рахунок гостевої команди</label>
									<input 
										name="awayScore" 
										type="number" 
										min="0"
										defaultValue={game.awayScore || ""}
										className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
									/>
								</div>
							</div>
						</div>

						{/* Рахунок по чвертях */}
						<div className="space-y-4 pt-6 border-t border-gray-200">
							<h2 className="text-xl font-semibold text-gray-900 mb-4">Рахунок по чвертях</h2>
							
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div className="space-y-4">
									<h3 className="text-lg font-medium text-blue-600">Домашня команда</h3>
									<div className="grid grid-cols-2 gap-4">
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">1-а чверть</label>
											<input 
												name="homeQ1" 
												type="number" 
												min="0"
												defaultValue={game.homeQ1 || ""}
												className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">2-а чверть</label>
											<input 
												name="homeQ2" 
												type="number" 
												min="0"
												defaultValue={game.homeQ2 || ""}
												className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">3-я чверть</label>
											<input 
												name="homeQ3" 
												type="number" 
												min="0"
												defaultValue={game.homeQ3 || ""}
												className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">4-а чверть</label>
											<input 
												name="homeQ4" 
												type="number" 
												min="0"
												defaultValue={game.homeQ4 || ""}
												className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
											/>
										</div>
									</div>
								</div>
								
								<div className="space-y-4">
									<h3 className="text-lg font-medium text-red-600">Гостьова команда</h3>
									<div className="grid grid-cols-2 gap-4">
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">1-а чверть</label>
											<input 
												name="awayQ1" 
												type="number" 
												min="0"
												defaultValue={game.awayQ1 || ""}
												className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">2-а чверть</label>
											<input 
												name="awayQ2" 
												type="number" 
												min="0"
												defaultValue={game.awayQ2 || ""}
												className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">3-я чверть</label>
											<input 
												name="awayQ3" 
												type="number" 
												min="0"
												defaultValue={game.awayQ3 || ""}
												className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">4-а чверть</label>
											<input 
												name="awayQ4" 
												type="number" 
												min="0"
												defaultValue={game.awayQ4 || ""}
												className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
											/>
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="flex gap-4 pt-6 border-t border-gray-200">
							<button 
								type="submit"
								className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
							>
								Зберегти зміни
							</button>
							<Link 
								href="/admin/games" 
								className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
							>
								Скасувати
							</Link>
						</div>
					</form>
				</div>
			</div>
		</div>
	)
}
