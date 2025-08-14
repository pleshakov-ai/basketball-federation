import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type TeamWithData = {
	id: string
	name: string
	slug: string
	logoUrl: string | null
	description: string | null
	founded: number | null
	city: string | null
	players: Array<{
		id: string
		firstName: string
		lastName: string
		position: string | null
		number: number | null
		photoUrl: string | null
		birthDate: Date | null
		height: number | null
		weight: number | null
		active: boolean
	}>
	championships: Array<{
		id: string
		championship: {
			name: string
			slug: string
			status: string
			season: string
		}
		points: number
		wins: number
		losses: number
		gamesPlayed: number
	}>
	homeGames: Array<{
		id: string
		awayTeam: { id: string; name: string; logoUrl: string | null }
		homeScore: number | null
		awayScore: number | null
		gameDate: Date
		status: string
		championship: { name: string; slug: string; status: string }
	}>
	awayGames: Array<{
		id: string
		homeTeam: { id: string; name: string; logoUrl: string | null }
		homeScore: number | null
		awayScore: number | null
		gameDate: Date
		status: string
		championship: { name: string; slug: string; status: string }
	}>
}

type PlayerData = TeamWithData['players'][0]

type GameData = {
	id: string
	homeTeam: { id: string; name: string; logoUrl: string | null }
	awayTeam: { id: string; name: string; logoUrl: string | null }
	homeScore: number | null
	awayScore: number | null
	gameDate: Date
	status: string
	championship: { name: string; slug: string; status: string }
}

type ChampionshipData = {
	id: string
	championship: {
		name: string
		slug: string
		status: string
		season: string
	}
	points: number
	wins: number
	losses: number
	gamesPlayed: number
}

export default async function TeamDetail({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params
	
	let team: TeamWithData | null = null
	let players: PlayerData[] = []
	let recentGames: GameData[] = []
	let championships: ChampionshipData[] = []

	try {
		team = await prisma.team.findUnique({
			where: { slug },
			include: {
				players: {
					where: { active: true },
					orderBy: [
						{ number: "asc" },
						{ lastName: "asc" }
					]
				},
				homeGames: {
					include: {
						awayTeam: true,
						championship: true
					},
					where: {
						status: "FINISHED"
					},
					orderBy: { gameDate: "desc" },
					take: 5
				},
				awayGames: {
					include: {
						homeTeam: true,
						championship: true
					},
					where: {
						status: "FINISHED"
					},
					orderBy: { gameDate: "desc" },
					take: 5
				},
				championships: {
					include: {
						championship: true
					},
					orderBy: {
						championship: { createdAt: "desc" }
					}
				}
			}
		})

		if (!team) return notFound()

		players = team.players
		championships = team.championships
		
		// Об'єднуємо домашні та виїзні ігри та нормалізуємо структуру
		const normalizedHomeGames: GameData[] = team.homeGames.map(game => ({
			id: game.id,
			homeTeam: { id: team!.id, name: team!.name, logoUrl: team!.logoUrl },
			awayTeam: game.awayTeam,
			homeScore: game.homeScore,
			awayScore: game.awayScore,
			gameDate: game.gameDate,
			status: game.status,
			championship: game.championship
		}))
		
		const normalizedAwayGames: GameData[] = team.awayGames.map(game => ({
			id: game.id,
			homeTeam: game.homeTeam,
			awayTeam: { id: team!.id, name: team!.name, logoUrl: team!.logoUrl },
			homeScore: game.homeScore,
			awayScore: game.awayScore,
			gameDate: game.gameDate,
			status: game.status,
			championship: game.championship
		}))
		
		const allGames = [...normalizedHomeGames, ...normalizedAwayGames]
		recentGames = allGames
			.sort((a, b) => new Date(b.gameDate).getTime() - new Date(a.gameDate).getTime())
			.slice(0, 5)

	} catch (error) {
		console.error("Error fetching team:", error)
		return notFound()
	}

	const getPositionText = (position: string | null) => {
		switch (position) {
			case "PG": return "Розігруючий"
			case "SG": return "Атак. захисник"
			case "SF": return "Легкий форвард"
			case "PF": return "Важкий форвард"
			case "C": return "Центровий"
			default: return "—"
		}
	}

	return (
		<div className="container mx-auto px-4 py-8">
			{/* Заголовок команди */}
			<div className="mb-8">
				<div className="flex items-center gap-6 mb-4">
					{team.logoUrl && (
						<div className="w-24 h-24 flex items-center justify-center">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img 
								src={team.logoUrl} 
								alt={team.name}
								className="max-w-full max-h-full object-contain"
							/>
						</div>
					)}
					<div>
						<h1 className="text-4xl font-bold">{team.name}</h1>
						{team.city && (
							<p className="text-xl text-muted-foreground">{team.city}</p>
						)}
						<div className="flex items-center gap-4 mt-2">
							{team.founded && (
								<Badge variant="outline">Заснована: {team.founded}</Badge>
							)}
							<Badge variant="default">Активна</Badge>
						</div>
					</div>
				</div>
				{team.description && (
					<p className="text-muted-foreground">{team.description}</p>
				)}
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
				{/* Основна інформація */}
				<div className="lg:col-span-2 space-y-6">
					{/* Склад команди */}
					<Card>
						<CardHeader>
							<CardTitle>Склад команди</CardTitle>
						</CardHeader>
						<CardContent>
							{players.length === 0 ? (
								<p className="text-muted-foreground">Гравці відсутні.</p>
							) : (
								<Table>
									<TableHeader>
										<TableRow>
											<TableHead className="w-16">#</TableHead>
											<TableHead>Гравець</TableHead>
											<TableHead>Позиція</TableHead>
											<TableHead className="text-center">Зріст</TableHead>
											<TableHead className="text-center">Вага</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{players.map((player) => (
											<TableRow key={player.id}>
												<TableCell className="font-bold">
													{player.number || "—"}
												</TableCell>
												<TableCell>
													<div className="flex items-center gap-3">
														{player.photoUrl && (
															// eslint-disable-next-line @next/next/no-img-element
															<img 
																src={player.photoUrl} 
																alt={`${player.firstName} ${player.lastName}`}
																className="w-10 h-10 rounded-full object-cover"
															/>
														)}
														<div>
															<div className="font-medium">
																{player.firstName} {player.lastName}
															</div>
															{player.birthDate && (
																<div className="text-sm text-muted-foreground">
																	{new Date().getFullYear() - new Date(player.birthDate).getFullYear()} років
																</div>
															)}
														</div>
													</div>
												</TableCell>
												<TableCell>{getPositionText(player.position)}</TableCell>
												<TableCell className="text-center">
													{player.height ? `${player.height} см` : "—"}
												</TableCell>
												<TableCell className="text-center">
													{player.weight ? `${player.weight} кг` : "—"}
												</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							)}
						</CardContent>
					</Card>

					{/* Останні ігри */}
					{recentGames.length > 0 && (
						<Card>
							<CardHeader>
								<CardTitle>Останні ігри</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3">
								{recentGames.map((game) => {
									const isHome = game.homeTeam?.id === team.id
									const opponent = isHome ? game.awayTeam : game.homeTeam
									const teamScore = isHome ? game.homeScore : game.awayScore
									const opponentScore = isHome ? game.awayScore : game.homeScore
									const isWin = teamScore !== null && opponentScore !== null && teamScore > opponentScore

									return (
										<div key={game.id} className="flex items-center justify-between p-4 border rounded">
											<div className="flex items-center gap-4">
												<div className={`px-2 py-1 rounded text-xs font-medium ${
													isWin ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
												}`}>
													{isWin ? "П" : "Пр"}
												</div>
												<div>
													<div className="font-medium">
														{isHome ? "vs" : "@"} {opponent.name}
													</div>
													<div className="text-sm text-muted-foreground">
														{game.championship.name} • {new Date(game.gameDate).toLocaleDateString("uk-UA")}
													</div>
												</div>
											</div>
											<div className="text-lg font-bold">
												{teamScore}:{opponentScore}
											</div>
										</div>
									)
								})}
							</CardContent>
						</Card>
					)}
				</div>

				{/* Бічна панель */}
				<div className="space-y-6">
					{/* Участь у чемпіонатах */}
					{championships.length > 0 && (
						<Card>
							<CardHeader>
								<CardTitle>Чемпіонати</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3">
								{championships.map((champ) => (
									<div key={champ.id} className="p-3 border rounded">
										<div className="font-medium">{champ.championship.name}</div>
										<div className="text-sm text-muted-foreground mb-2">
											{champ.championship.season}
										</div>
										<div className="grid grid-cols-3 gap-2 text-sm">
											<div className="text-center">
												<div className="font-medium">{champ.gamesPlayed}</div>
												<div className="text-muted-foreground">Ігор</div>
											</div>
											<div className="text-center">
												<div className="font-medium text-green-600">{champ.wins}</div>
												<div className="text-muted-foreground">Перемог</div>
											</div>
											<div className="text-center">
												<div className="font-medium">{champ.points}</div>
												<div className="text-muted-foreground">Очок</div>
											</div>
										</div>
									</div>
								))}
							</CardContent>
						</Card>
					)}

					{/* Статистика команди */}
					<Card>
						<CardHeader>
							<CardTitle>Інформація</CardTitle>
						</CardHeader>
						<CardContent className="space-y-3">
							{team.city && (
								<div className="flex justify-between">
									<span className="text-muted-foreground">Місто:</span>
									<span className="font-medium">{team.city}</span>
								</div>
							)}
							{team.founded && (
								<div className="flex justify-between">
									<span className="text-muted-foreground">Заснована:</span>
									<span className="font-medium">{team.founded}</span>
								</div>
							)}
							<div className="flex justify-between">
								<span className="text-muted-foreground">Гравців у складі:</span>
								<span className="font-medium">{players.length}</span>
							</div>
							<div className="flex justify-between">
								<span className="text-muted-foreground">Чемпіонатів:</span>
								<span className="font-medium">{championships.length}</span>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	)
}
