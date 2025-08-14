import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const dynamic = "force-dynamic"

export default async function ChampionshipsPage() {
	let championships: Array<{
		id: string
		name: string
		slug: string
		description: string | null
		season: string
		status: string
		startDate: Date | null
		endDate: Date | null
	}> = []

	try {
		championships = await prisma.championship.findMany({
			orderBy: { createdAt: "desc" },
		})
	} catch (e) {
		console.error("Error fetching championships:", e)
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
			<h1 className="text-4xl font-bold mb-6">Чемпіонати</h1>
			
			{championships.length === 0 ? (
				<div className="text-center text-muted-foreground">
					Чемпіонати відсутні.
				</div>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{championships.map((championship) => (
						<Link key={championship.id} href={`/championships/${championship.slug}`}>
							<Card className="h-full hover:shadow-md transition">
								<CardHeader>
									<div className="flex items-center justify-between mb-2">
										<Badge variant={getStatusColor(championship.status)}>
											{getStatusText(championship.status)}
										</Badge>
										<span className="text-sm text-muted-foreground">
											{championship.season}
										</span>
									</div>
									<CardTitle>{championship.name}</CardTitle>
									<CardDescription>
										{championship.startDate && championship.endDate ? (
											`${new Date(championship.startDate).toLocaleDateString("uk-UA")} - ${new Date(championship.endDate).toLocaleDateString("uk-UA")}`
										) : (
											"Дати уточнюються"
										)}
									</CardDescription>
								</CardHeader>
								{championship.description && (
									<CardContent>
										<p className="text-muted-foreground">
											{championship.description}
										</p>
									</CardContent>
								)}
							</Card>
						</Link>
					))}
				</div>
			)}
		</div>
	)
}
