import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

async function createGame(formData: FormData) {
	"use server"
	const championshipId = String(formData.get("championshipId") || "")
	const homeTeamId = String(formData.get("homeTeamId") || "")
	const awayTeamId = String(formData.get("awayTeamId") || "")
	const gameDate = new Date(String(formData.get("gameDate") || ""))
	const venue = String(formData.get("venue") || "")
	const status = String(formData.get("status") || "SCHEDULED")

	await prisma.game.create({
		data: { 
			championshipId, 
			homeTeamId, 
			awayTeamId, 
			gameDate, 
			venue: venue || null,
			status: status as "SCHEDULED" | "LIVE" | "FINISHED" | "CANCELLED"
		}
	})

	revalidatePath("/schedule")
	return redirect("/admin/games")
}

export default async function NewGamePage() {
	const session = await getServerSession(authOptions)
	if (!session || session.user.role !== "ADMIN") {
		redirect("/auth/signin")
	}

	const [championships, teams] = await Promise.all([
		prisma.championship.findMany({ orderBy: { name: "asc" } }),
		prisma.team.findMany({ where: { active: true }, orderBy: { name: "asc" } })
	])

	return (
		<div className="container mx-auto px-4 py-8 max-w-2xl">
			<h1 className="text-3xl font-bold mb-6">Нова гра</h1>
			<form action={createGame} className="space-y-4">
				<div>
					<label className="block text-sm mb-1">Чемпіонат</label>
					<select name="championshipId" className="w-full border rounded px-3 py-2" required>
						<option value="">Оберіть чемпіонат</option>
						{championships.map((champ) => (
							<option key={champ.id} value={champ.id}>
								{champ.name} ({champ.season})
							</option>
						))}
					</select>
				</div>
				<div className="grid grid-cols-2 gap-4">
					<div>
						<label className="block text-sm mb-1">Домашня команда</label>
						<select name="homeTeamId" className="w-full border rounded px-3 py-2" required>
							<option value="">Оберіть команду</option>
							{teams.map((team) => (
								<option key={team.id} value={team.id}>
									{team.name}
								</option>
							))}
						</select>
					</div>
					<div>
						<label className="block text-sm mb-1">Гостьова команда</label>
						<select name="awayTeamId" className="w-full border rounded px-3 py-2" required>
							<option value="">Оберіть команду</option>
							{teams.map((team) => (
								<option key={team.id} value={team.id}>
									{team.name}
								</option>
							))}
						</select>
					</div>
				</div>
				<div>
					<label className="block text-sm mb-1">Дата та час гри</label>
					<input 
						name="gameDate" 
						type="datetime-local" 
						className="w-full border rounded px-3 py-2" 
						required 
					/>
				</div>
				<div>
					<label className="block text-sm mb-1">Місце проведення</label>
					<input name="venue" className="w-full border rounded px-3 py-2" placeholder="Спортзал, арена" />
				</div>
				<div>
					<label className="block text-sm mb-1">Статус</label>
					<select name="status" className="w-full border rounded px-3 py-2">
						<option value="SCHEDULED">Заплановано</option>
						<option value="POSTPONED">Перенесено</option>
						<option value="CANCELLED">Скасовано</option>
					</select>
				</div>
				<div className="flex gap-2">
					<button className="px-4 py-2 rounded bg-primary text-primary-foreground">
						Створити
					</button>
					<Link 
						href="/admin/games" 
						className="px-4 py-2 rounded border"
					>
						Скасувати
					</Link>
				</div>
			</form>
		</div>
	)
}
