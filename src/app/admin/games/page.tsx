import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { Badge } from "@/components/ui/badge"

async function deleteGame(formData: FormData) {
	"use server"
	const id = String(formData.get("id"))
	await prisma.game.delete({ where: { id } })
	revalidatePath("/admin/games")
}

export default async function AdminGamesList() {
	const session = await getServerSession(authOptions)
	if (!session || session.user.role !== "ADMIN") {
		redirect("/auth/signin")
	}

	const games = await prisma.game.findMany({ 
		orderBy: { gameDate: "desc" },
		include: {
			homeTeam: true,
			awayTeam: true,
			championship: true
		},
		take: 50
	})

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

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
			<div className="max-w-7xl mx-auto px-4 py-8">
				<div className="flex items-center justify-between mb-8">
					<div>
						<h1 className="text-4xl font-bold text-gray-900 mb-2">Ігри</h1>
						<p className="text-lg text-gray-600">Керування іграми та результатами</p>
					</div>
					<Link 
						href="/admin/games/new" 
						className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
					>
						+ Нова гра
					</Link>
				</div>
				
				<div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
					<div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
						<h2 className="text-lg font-semibold text-gray-900">Список ігор</h2>
					</div>
					<div className="divide-y divide-gray-200">
						{games.map((game) => (
							<div key={game.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-4 flex-1">
										<Badge variant={getStatusColor(game.status)} className="text-sm px-3 py-1">
											{getStatusText(game.status)}
										</Badge>
										<div>
											<div className="font-medium text-gray-900 text-lg">
												{game.homeTeam.name} vs {game.awayTeam.name}
											</div>
											<div className="text-sm text-gray-600 mt-1">
												{game.championship.name}
											</div>
											<div className="text-sm text-gray-500 mt-1">
												{new Date(game.gameDate).toLocaleString("uk-UA")}
												{game.venue && ` • ${game.venue}`}
											</div>
											{game.status === "FINISHED" && game.homeScore !== null && game.awayScore !== null && (
												<div className="text-sm font-medium text-gray-900 mt-1">
													Рахунок: {game.homeScore}:{game.awayScore}
												</div>
											)}
										</div>
									</div>
									<div className="flex items-center gap-3">
										<Link 
											href={`/admin/games/${game.id}/edit`} 
											className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
										>
											Редагувати
										</Link>
										<form action={deleteGame}>
											<input type="hidden" name="id" value={game.id} />
											<button 
												type="submit"
												className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium"
											>
												Видалити
											</button>
										</form>
									</div>
								</div>
							</div>
						))}
						
						{games.length === 0 && (
							<div className="px-6 py-12 text-center">
								<div className="text-gray-500 text-lg mb-2">Ігор ще немає</div>
								<p className="text-gray-400">Створіть першу гру, щоб почати</p>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	)
}
