import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"

type NewsItem = {
	id: string
	title: string
	content: string
	slug: string
	published: boolean
	featured: boolean
	publishedAt: Date | null
	createdAt: Date
	updatedAt: Date
	excerpt: string | null
	imageUrl: string | null
	authorId: string
}

export default async function NewsDetail({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params
	let news: NewsItem | null = null
	
	try {
		news = await prisma.news.findUnique({ 
			where: { slug },
			select: {
				id: true,
				title: true,
				content: true,
				slug: true,
				published: true,
				featured: true,
				publishedAt: true,
				createdAt: true,
				updatedAt: true,
				excerpt: true,
				imageUrl: true,
				authorId: true
			}
		})
	} catch (error) {
		console.error('Error fetching news:', error)
		return notFound()
	}

	if (!news || !news.published) {
		return notFound()
	}

	return (
		<div className="container mx-auto px-4 py-8 max-w-3xl">
			<div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
				<span>
					{news.publishedAt 
						? new Date(news.publishedAt).toLocaleDateString("uk-UA") 
						: new Date(news.createdAt).toLocaleDateString("uk-UA")
					}
				</span>
				{news.featured && <Badge>Головне</Badge>}
			</div>
			
			<h1 className="text-4xl font-bold mb-6">{news.title}</h1>
			
			{news.imageUrl && (
				// eslint-disable-next-line @next/next/no-img-element
				<img 
					src={news.imageUrl} 
					alt={news.title} 
					className="w-full rounded mb-6" 
				/>
			)}
			
			{news.excerpt && (
				<div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
					<p className="text-lg text-gray-600 dark:text-gray-300 italic">
						{news.excerpt}
					</p>
				</div>
			)}
			
			<div 
				className="space-y-4 leading-relaxed prose prose-lg max-w-none dark:prose-invert" 
				dangerouslySetInnerHTML={{ __html: news.content }} 
			/>
			
			<div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
				<p className="text-sm text-gray-500 dark:text-gray-400">
					Опубліковано: {new Date(news.createdAt).toLocaleDateString("uk-UA", {
						year: 'numeric',
						month: 'long',
						day: 'numeric',
						hour: '2-digit',
						minute: '2-digit'
					})}
				</p>
			</div>
		</div>
	)
}


