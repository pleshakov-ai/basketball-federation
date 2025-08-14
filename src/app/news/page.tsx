import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Pagination } from "@/components/ui/pagination"

export const dynamic = "force-dynamic"

const PER_PAGE = 9

export default async function NewsIndex({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
	const params = await searchParams
	const page = Math.max(1, Number(params?.page ?? "1") || 1)
	const skip = (page - 1) * PER_PAGE

	let items: Array<{ id: string; slug: string; title: string; excerpt: string | null; featured: boolean; publishedAt: Date | null }> = []
	let total = 0

	try {
		const [i, t] = await Promise.all([
			prisma.news.findMany({
				where: { published: true },
				orderBy: { publishedAt: "desc" },
				skip,
				take: PER_PAGE,
			}),
			prisma.news.count({ where: { published: true } }),
		])
		items = i
		total = t
	} catch {
		// DB недоступна: показати порожній список
	}

	return (
		<div className="container mx-auto px-4 py-8">
			<h1 className="text-4xl font-bold mb-6">Новини</h1>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{items.length === 0 ? (
					<div className="text-muted-foreground">Новини відсутні.</div>
				) : items.map((n) => (
					<Link key={n.id} href={`/news/${n.slug}`}>
						<Card className="h-full hover:shadow-md transition">
							<CardHeader>
								{n.featured ? <Badge className="w-fit mb-2">Головне</Badge> : null}
								<CardTitle>{n.title}</CardTitle>
								<CardDescription>{n.publishedAt ? new Date(n.publishedAt).toLocaleDateString("uk-UA") : ""}</CardDescription>
							</CardHeader>
							<CardContent>
								<p className="text-muted-foreground truncate">{n.excerpt ?? ""}</p>
							</CardContent>
						</Card>
					</Link>
				))}
			</div>
			<Pagination page={page} total={total} perPage={PER_PAGE} basePath="/news" />
		</div>
	)
}


