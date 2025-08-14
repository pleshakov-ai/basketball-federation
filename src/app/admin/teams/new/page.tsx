import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { ImageUploader } from "@/components/admin/image-uploader"

async function createTeam(formData: FormData) {
	"use server"
	const name = String(formData.get("name") || "")
	const slug = String(formData.get("slug") || "")
	const city = String(formData.get("city") || "")
	const logoUrl = String(formData.get("logoUrl") || "")
	const description = String(formData.get("description") || "")
	const founded = formData.get("founded") ? Number(formData.get("founded")) : null
	const active = formData.get("active") === "on"

	await prisma.team.create({
		data: { name, slug, city, logoUrl, description, founded, active }
	})

	revalidatePath("/teams")
	return redirect("/admin/teams")
}

export default async function NewTeamPage() {
	const session = await getServerSession(authOptions)
	if (!session || session.user.role !== "ADMIN") {
		redirect("/auth/signin")
	}

	return (
		<div className="container mx-auto px-4 py-8 max-w-2xl">
			<h1 className="text-3xl font-bold mb-6">Нова команда</h1>
			<form action={createTeam} className="space-y-4">
				<div>
					<label className="block text-sm mb-1">Назва команди</label>
					<input name="name" className="w-full border rounded px-3 py-2" required />
				</div>
				<div>
					<label className="block text-sm mb-1">Slug (для URL)</label>
					<input name="slug" className="w-full border rounded px-3 py-2" required />
				</div>
				<div>
					<label className="block text-sm mb-1">Місто</label>
					<input name="city" className="w-full border rounded px-3 py-2" />
				</div>
				<div className="space-y-2">
					<label className="block text-sm mb-1">Логотип</label>
					<ImageUploader name="logoUrl" />
				</div>
				<div>
					<label className="block text-sm mb-1">Опис</label>
					<textarea name="description" className="w-full border rounded px-3 py-2 min-h-24" />
				</div>
				<div>
					<label className="block text-sm mb-1">Рік заснування</label>
					<input 
						name="founded" 
						type="number" 
						min="1900" 
						max={new Date().getFullYear()} 
						className="w-full border rounded px-3 py-2" 
					/>
				</div>
				<div className="flex items-center gap-2">
					<input type="checkbox" name="active" defaultChecked />
					<label className="text-sm">Активна команда</label>
				</div>
				<div className="flex gap-2">
					<button className="px-4 py-2 rounded bg-primary text-primary-foreground">
						Створити
					</button>
					<Link 
						href="/admin/teams" 
						className="px-4 py-2 rounded border"
					>
						Скасувати
					</Link>
				</div>
			</form>
		</div>
	)
}
