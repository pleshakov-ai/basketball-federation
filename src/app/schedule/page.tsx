import { prisma } from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const dynamic = "force-dynamic"

type GameWithTeams = {
	id: string
	homeTeam: { name: string; logoUrl: string | null }
	awayTeam: { name: string; logoUrl: string | null }
	homeScore: number | null
	awayScore: number | null
	gameDate: Date
	status: string
	venue: string | null
	championship: { name: string } | null
}

export default async function SchedulePage() {
	let upcomingGames: GameWithTeams[] = []
	let recentGames: GameWithTeams[] = []
	let liveGames: GameWithTeams[] = []

	try {
		const now = new Date()

		// Майбутні ігри
		upcomingGames = await prisma.game.findMany({
			where: {
				status: "SCHEDULED",
				gameDate: { gte: now }
			},
			include: {
				homeTeam: true,
				awayTeam: true,
				championship: true
			},
			orderBy: { gameDate: "asc" },
			take: 20
		})

		// Останні результати
		recentGames = await prisma.game.findMany({
			where: {
				status: "FINISHED",
				gameDate: { lt: now }
			},
			include: {
				homeTeam: true,
				awayTeam: true,
				championship: true
			},
			orderBy: { gameDate: "desc" },
			take: 20
		})

		// Живі ігри
		liveGames = await prisma.game.findMany({
			where: {
				status: "LIVE"
			},
			include: {
				homeTeam: true,
				awayTeam: true,
				championship: true
			},
			orderBy: { gameDate: "desc" }
		})

	} catch (error) {
		console.error("Error fetching games:", error)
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

	const GameCard = ({ game }: { game: GameWithTeams }) => (
		<Card className="hover:shadow-md transition">
			<CardHeader>
				<div className="flex items-center justify-between mb-2">
					<Badge variant={getStatusColor(game.status)}>
						{getStatusText(game.status)}
					</Badge>
					<span className="text-sm text-muted-foreground">
						{game.championship?.name || 'Без чемпіонату'}
					</span>
				</div>
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-3">
						{game.homeTeam.logoUrl && (
							// eslint-disable-next-line @next/next/no-img-element
							<img 
								src={game.homeTeam.logoUrl} 
								alt={game.homeTeam.name}
								className="w-8 h-8 object-contain"
							/>
						)}
						<span className="font-semibold">{game.homeTeam.name}</span>
					</div>
					
					<div className="flex items-center gap-2">
						{game.status === "FINISHED" ? (
							<span className="text-2xl font-bold">
								{game.homeScore}:{game.awayScore}
							</span>
						) : (
							<span className="text-lg text-muted-foreground">VS</span>
						)}
					</div>
					
					<div className="flex items-center gap-3">
						<span className="font-semibold">{game.awayTeam.name}</span>
						{game.awayTeam.logoUrl && (
							// eslint-disable-next-line @next/next/no-img-element
							<img 
								src={game.awayTeam.logoUrl} 
								alt={game.awayTeam.name}
								className="w-8 h-8 object-contain"
							/>
						)}
					</div>
				</div>
			</CardHeader>
			<CardContent>
				<div className="flex items-center justify-between text-sm text-muted-foreground">
					<span>
						{new Date(game.gameDate).toLocaleDateString("uk-UA")} о {new Date(game.gameDate).toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" })}
					</span>
					{game.venue && (
						<span>{game.venue}</span>
					)}
				</div>
			</CardContent>
		</Card>
	)

	return (
		<div className="container mx-auto px-4 py-8">
			<h1 className="text-4xl font-bold mb-6">Розклад ігор</h1>
			
			<Tabs defaultValue="upcoming" className="w-full">
				<TabsList className="grid w-full grid-cols-3">
					<TabsTrigger value="upcoming">
						Майбутні ігри ({upcomingGames.length})
					</TabsTrigger>
					<TabsTrigger value="results">
						Результати ({recentGames.length})
					</TabsTrigger>
					<TabsTrigger value="live">
						Наживо ({liveGames.length})
					</TabsTrigger>
				</TabsList>

				<TabsContent value="upcoming" className="mt-6">
					{upcomingGames.length === 0 ? (
						<div className="text-center text-muted-foreground py-8">
							Майбутні ігри відсутні.
						</div>
					) : (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
							{upcomingGames.map((game) => (
								<GameCard key={game.id} game={game} />
							))}
						</div>
					)}
				</TabsContent>

				<TabsContent value="results" className="mt-6">
					{recentGames.length === 0 ? (
						<div className="text-center text-muted-foreground py-8">
							Результати відсутні.
						</div>
					) : (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
							{recentGames.map((game) => (
								<GameCard key={game.id} game={game} />
							))}
						</div>
					)}
				</TabsContent>

				<TabsContent value="live" className="mt-6">
					{liveGames.length === 0 ? (
						<div className="text-center text-muted-foreground py-8">
							Наразі немає живих трансляцій.
						</div>
					) : (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
							{liveGames.map((game) => (
								<GameCard key={game.id} game={game} />
							))}
						</div>
					)}
				</TabsContent>
			</Tabs>
		</div>
	)
}
