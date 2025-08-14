import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { ImageUploader } from "@/components/admin/image-uploader"
import { WysiwygEditor } from "@/components/admin/wysiwyg-editor"
import Link from "next/link"

async function updateNews(formData: FormData) {
	"use server"
	const id = String(formData.get("id"))
	const title = String(formData.get("title") || "")
	const slug = String(formData.get("slug") || "")
	const excerpt = String(formData.get("excerpt") || "")
	const content = String(formData.get("content") || "")
	const imageUrl = String(formData.get("imageUrl") || "")
	const published = formData.get("published") === "on"
	const featured = formData.get("featured") === "on"
	const publishedAt = published ? new Date() : null

	await prisma.news.update({
		where: { id },
		data: { title, slug, excerpt, content, imageUrl, published, featured, publishedAt },
	})

	revalidatePath("/news")
	return redirect("/admin/news")
}

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params
	const session = await getServerSession(authOptions)
	if (!session || session.user.role !== "ADMIN") {
		redirect("/auth/signin")
	}

	const item = await prisma.news.findUnique({ where: { id } })
	if (!item) redirect("/admin/news")

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
			<div className="max-w-4xl mx-auto px-4 py-8">
				<div className="flex items-center justify-between mb-8">
					<div>
						<h1 className="text-4xl font-bold text-gray-900 mb-2">Редагувати новину</h1>
						<p className="text-lg text-gray-600">Редагування існуючої новини</p>
					</div>
					<Link 
						href="/admin/news" 
						className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
					>
						← Назад до списку
					</Link>
				</div>
				
				<div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
					<form action={updateNews} className="space-y-6">
						<input type="hidden" name="id" value={item.id} />
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Заголовок</label>
							<input 
								name="title" 
								defaultValue={item.title} 
								className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
								required 
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Slug</label>
							<input 
								name="slug" 
								defaultValue={item.slug} 
								className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
								required 
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Короткий опис</label>
							<input 
								name="excerpt" 
								defaultValue={item.excerpt ?? ""} 
								className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" 
							/>
						</div>
						<div className="space-y-2">
							<label className="block text-sm font-medium text-gray-700 mb-2">Зображення</label>
							<ImageUploader name="imageUrl" defaultValue={item.imageUrl ?? ""} />
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">Контент</label>
							<WysiwygEditor name="content" defaultValue={item.content} />
						</div>
						<div className="flex items-center gap-6">
							<label className="flex items-center gap-3 text-sm font-medium text-gray-700">
								<input 
									type="checkbox" 
									name="published" 
									defaultChecked={item.published}
									className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" 
								/> 
								Опубліковано
							</label>
							<label className="flex items-center gap-3 text-sm font-medium text-gray-700">
								<input 
									type="checkbox" 
									name="featured" 
									defaultChecked={item.featured}
									className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" 
								/> 
								Головне
							</label>
						</div>
						<div className="flex gap-4 pt-4">
							<button 
								type="submit"
								className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
							>
								Зберегти зміни
							</button>
							<Link 
								href="/admin/news" 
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


