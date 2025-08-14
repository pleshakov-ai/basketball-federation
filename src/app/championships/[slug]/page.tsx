import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type ChampionshipWithTeams = {
	id: string
	name: string
	slug: string
	status: string
	season: string
	description: string | null
	startDate: Date | null
	endDate: Date | null
	teams: Array<{
		id: string
		team: {
			id: string
			name: string
			logoUrl: string | null
		}
		points: number
		wins: number
		losses: number
		gamesPlayed: number
	}>
	games: GameData[]
}

type GameData = {
	id: string
	homeTeam: { name: string; logoUrl: string | null }
	awayTeam: { name: string; logoUrl: string | null }
	homeScore: number | null
	awayScore: number | null
	gameDate: Date
	status: string
	venue: string | null
}

export default async function ChampionshipDetail({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params
	
	let championship: ChampionshipWithTeams | null = null
	let standings: ChampionshipWithTeams['teams'] = []
	let recentGames: GameData[] = []
	let upcomingGames: GameData[] = []

	try {
		championship = await prisma.championship.findUnique({
			where: { slug },
			include: {
				teams: {
					include: {
						team: true
					},
					orderBy: [
						{ points: "desc" },
						{ wins: "desc" },
						{ gamesPlayed: "asc" }
					]
				},
				games: {
					include: {
						homeTeam: true,
						awayTeam: true
					},
					orderBy: { gameDate: "desc" },
					take: 10
				}
			}
		})

		if (!championship) return notFound()

		standings = championship.teams
		
		// Розділяємо ігри на зіграні та майбутні
		const now = new Date()
		recentGames = championship.games
			.filter((game: GameData) => game.status === "FINISHED" && game.gameDate < now)
			.slice(0, 5)
		
		upcomingGames = championship.games
			.filter((game: GameData) => game.status === "SCHEDULED" && game.gameDate > now)
			.slice(0, 5)

	} catch (error) {
		console.error("Error fetching championship:", error)
		return notFound()
	}

	const getStatusColor = (status: string) => {
		switch (status) {
			case "ACTIVE": return "default"
			case "COMPLETED": return "secondary"
			case "UPCOMING": return "outline"
			case "CANCELLED": return "destructive"
			default: return "outline"
		}
	}

	const getStatusText = (status: string) => {
		switch (status) {
			case "ACTIVE": return "Активний"
			case "COMPLETED": return "Завершений"
			case "UPCOMING": return "Майбутній"
			case "CANCELLED": return "Скасований"
			default: return status
		}
	}

	return (
		<div className="container mx-auto px-4 py-8">
			{/* Заголовок чемпіонату */}
			<div className="mb-8">
				<div className="flex items-center gap-4 mb-4">
					<h1 className="text-4xl font-bold">{championship.name}</h1>
					<Badge variant={getStatusColor(championship.status)}>
						{getStatusText(championship.status)}
					</Badge>
				</div>
				<div className="flex items-center gap-4 text-muted-foreground">
					<span>Сезон: {championship.season}</span>
					{championship.startDate && championship.endDate && (
						<span>
							{new Date(championship.startDate).toLocaleDateString("uk-UA")} - {new Date(championship.endDate).toLocaleDateString("uk-UA")}
						</span>
					)}
				</div>
				{championship.description && (
					<p className="mt-2 text-muted-foreground">{championship.description}</p>
				)}
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
				{/* Турнірна таблиця */}
				<div className="lg:col-span-2">
					<Card>
						<CardHeader>
							<CardTitle>Турнірна таблиця</CardTitle>
						</CardHeader>
						<CardContent>
							{standings.length === 0 ? (
								<p className="text-muted-foreground">Команди відсутні.</p>
							) : (
								<Table>
									<TableHeader>
										<TableRow>
											<TableHead className="w-12">#</TableHead>
											<TableHead>Команда</TableHead>
											<TableHead className="text-center">І</TableHead>
											<TableHead className="text-center">П</TableHead>
											<TableHead className="text-center">Пр</TableHead>
											<TableHead className="text-center">О</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{standings.map((standing, index) => (
											<TableRow key={standing.id}>
												<TableCell className="font-medium">{index + 1}</TableCell>
												<TableCell>
													<div className="flex items-center gap-2">
														{standing.team.logoUrl && (
															// eslint-disable-next-line @next/next/no-img-element
															<img 
																src={standing.team.logoUrl} 
																alt={standing.team.name}
																className="w-6 h-6 object-contain"
															/>
														)}
														<span className="font-medium">{standing.team.name}</span>
													</div>
												</TableCell>
												<TableCell className="text-center">{standing.gamesPlayed}</TableCell>
												<TableCell className="text-center text-green-600">{standing.wins}</TableCell>
												<TableCell className="text-center text-red-600">{standing.losses}</TableCell>
												<TableCell className="text-center font-bold">{standing.points}</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							)}
						</CardContent>
					</Card>
				</div>

				{/* Бічна панель з іграми */}
				<div className="space-y-6">
					{/* Останні результати */}
					{recentGames.length > 0 && (
						<Card>
							<CardHeader>
								<CardTitle>Останні результати</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3">
								{recentGames.map((game) => (
									<div key={game.id} className="flex items-center justify-between p-3 border rounded">
										<div className="flex items-center gap-2">
											<span className="text-sm font-medium">{game.homeTeam.name}</span>
											<span className="text-lg font-bold">{game.homeScore}</span>
										</div>
										<span className="text-xs text-muted-foreground">VS</span>
										<div className="flex items-center gap-2">
											<span className="text-lg font-bold">{game.awayScore}</span>
											<span className="text-sm font-medium">{game.awayTeam.name}</span>
										</div>
									</div>
								))}
							</CardContent>
						</Card>
					)}

					{/* Майбутні ігри */}
					{upcomingGames.length > 0 && (
						<Card>
							<CardHeader>
								<CardTitle>Майбутні ігри</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3">
								{upcomingGames.map((game) => (
									<div key={game.id} className="p-3 border rounded">
										<div className="flex items-center justify-between mb-1">
											<span className="text-sm font-medium">{game.homeTeam.name}</span>
											<span className="text-xs text-muted-foreground">VS</span>
											<span className="text-sm font-medium">{game.awayTeam.name}</span>
										</div>
										<div className="text-xs text-muted-foreground text-center">
											{new Date(game.gameDate).toLocaleDateString("uk-UA")} о {new Date(game.gameDate).toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" })}
										</div>
										{game.venue && (
											<div className="text-xs text-muted-foreground text-center mt-1">
												{game.venue}
											</div>
										)}
									</div>
								))}
							</CardContent>
						</Card>
					)}
				</div>
			</div>
		</div>
	)
}
