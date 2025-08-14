import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

async function deleteTeam(formData: FormData) {
	"use server"
	const id = String(formData.get("id"))
	await prisma.team.delete({ where: { id } })
	revalidatePath("/admin/teams")
}

export default async function AdminTeamsList() {
	const session = await getServerSession(authOptions)
	if (!session || session.user.role !== "ADMIN") {
		redirect("/auth/signin")
	}

	const teams = await prisma.team.findMany({ 
		orderBy: { name: "asc" },
		include: {
			_count: {
				select: {
					players: true,
					championships: true
				}
			}
		}
	})

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
			<div className="max-w-7xl mx-auto px-4 py-8">
				<div className="flex items-center justify-between mb-8">
					<div>
						<h1 className="text-4xl font-bold text-gray-900 mb-2">Команди</h1>
						<p className="text-lg text-gray-600">Керування командами та гравцями</p>
					</div>
					<Link 
						href="/admin/teams/new" 
						className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
					>
						+ Нова команда
					</Link>
				</div>
				
				<div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
					<div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
						<h2 className="text-lg font-semibold text-gray-900">Список команд</h2>
					</div>
					<div className="divide-y divide-gray-200">
						{teams.map((team) => (
							<div key={team.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-4 flex-1">
										{team.logoUrl ? (
											// eslint-disable-next-line @next/next/no-img-element
											<img 
												src={team.logoUrl} 
												alt={team.name}
												className="w-16 h-16 object-contain rounded-lg border border-gray-200"
											/>
										) : (
											<div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
												<span className="text-2xl text-gray-400">🏀</span>
											</div>
										)}
										<div>
											<div className="font-medium text-gray-900 text-lg">{team.name}</div>
											<div className="text-sm text-gray-600 mt-1">
												{team.city} • /{team.slug}
											</div>
											<div className="text-sm text-gray-500 mt-1">
												{team._count.players} гравців • {team._count.championships} чемпіонатів
											</div>
										</div>
									</div>
									<div className="flex items-center gap-3">
										<Link 
											href={`/admin/teams/${team.id}/edit`} 
											className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
										>
											Редагувати
										</Link>
										<form action={deleteTeam}>
											<input type="hidden" name="id" value={team.id} />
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
						
						{teams.length === 0 && (
							<div className="px-6 py-12 text-center">
								<div className="text-gray-500 text-lg mb-2">Команд ще немає</div>
								<p className="text-gray-400">Створіть першу команду, щоб почати</p>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	)
}
