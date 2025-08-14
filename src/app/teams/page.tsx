import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const dynamic = "force-dynamic"

export default async function TeamsPage() {
	let teams: Array<{
		id: string
		name: string
		slug: string
		city: string | null
		logoUrl: string | null
		description: string | null
		founded: number | null
		active: boolean
	}> = []

	try {
		teams = await prisma.team.findMany({
			where: { active: true },
			orderBy: { name: "asc" },
		})
	} catch (e) {
		console.error("Error fetching teams:", e)
	}

	return (
		<div className="container mx-auto px-4 py-8">
			<h1 className="text-4xl font-bold mb-6">Команди</h1>
			
			{teams.length === 0 ? (
				<div className="text-center text-muted-foreground">
					Команди відсутні.
				</div>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
					{teams.map((team) => (
						<Link key={team.id} href={`/teams/${team.slug}`}>
							<Card className="h-full hover:shadow-md transition">
								<CardHeader className="text-center">
									{team.logoUrl && (
										<div className="mx-auto mb-4 w-20 h-20 flex items-center justify-center">
											{/* eslint-disable-next-line @next/next/no-img-element */}
											<img 
												src={team.logoUrl} 
												alt={team.name}
												className="max-w-full max-h-full object-contain"
											/>
										</div>
									)}
									<CardTitle className="text-xl">{team.name}</CardTitle>
									{team.city && (
										<CardDescription>{team.city}</CardDescription>
									)}
									{team.founded && (
										<Badge variant="outline" className="w-fit mx-auto">
											Заснована: {team.founded}
										</Badge>
									)}
								</CardHeader>
								{team.description && (
									<CardContent>
										<p className="text-sm text-muted-foreground text-center">
											{team.description}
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
