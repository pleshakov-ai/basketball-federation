import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

async function deleteNews(formData: FormData) {
	"use server"
	const id = String(formData.get("id"))
	await prisma.news.delete({ where: { id } })
	revalidatePath("/admin/news")
}

export default async function AdminNewsList() {
	const session = await getServerSession(authOptions)
	if (!session || session.user.role !== "ADMIN") {
		redirect("/auth/signin")
	}

	const items = await prisma.news.findMany({ orderBy: { createdAt: "desc" } })

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
			<div className="max-w-7xl mx-auto px-4 py-8">
				<div className="flex items-center justify-between mb-8">
					<div>
						<h1 className="text-4xl font-bold text-gray-900 mb-2">Новини</h1>
						<p className="text-lg text-gray-600">Керування новинами та публікаціями</p>
					</div>
					<Link 
						href="/admin/news/new" 
						className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
					>
						+ Нова новина
					</Link>
				</div>
				
				<div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
					<div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
						<h2 className="text-lg font-semibold text-gray-900">Список новин</h2>
					</div>
					<div className="divide-y divide-gray-200">
						{items.map((n) => (
							<div key={n.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
								<div className="flex items-center justify-between">
									<div className="flex-1">
										<div className="font-medium text-gray-900 text-lg">{n.title}</div>
										<div className="text-sm text-gray-500 mt-1">/{n.slug}</div>
										<div className="text-xs text-gray-400 mt-1">
											Створено: {new Date(n.createdAt).toLocaleDateString('uk-UA')}
										</div>
									</div>
									<div className="flex items-center gap-3">
										<Link 
											href={`/admin/news/${n.id}/edit`} 
											className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
										>
											Редагувати
										</Link>
										<form action={deleteNews}>
											<input type="hidden" name="id" value={n.id} />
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
						
						{items.length === 0 && (
							<div className="px-6 py-12 text-center">
								<div className="text-gray-500 text-lg mb-2">Новин ще немає</div>
								<p className="text-gray-400">Створіть першу новину, щоб почати</p>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	)
}


