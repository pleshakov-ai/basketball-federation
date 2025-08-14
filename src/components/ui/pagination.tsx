import Link from "next/link"

interface PaginationProps {
	page: number
	total: number
	perPage: number
	basePath: string
}

export function Pagination({ page, total, perPage, basePath }: PaginationProps) {
	const totalPages = Math.max(1, Math.ceil(total / perPage))
	const prev = Math.max(1, page - 1)
	const next = Math.min(totalPages, page + 1)

	if (totalPages <= 1) return null

	return (
		<div className="flex items-center justify-center gap-2 mt-8">
			<Link
				href={`${basePath}?page=${prev}`}
				className="px-3 py-1 rounded border hover:bg-muted"
				aria-disabled={page === 1}
			>
				Назад
			</Link>
			<span className="text-sm text-muted-foreground">
				Сторінка {page} з {totalPages}
			</span>
			<Link
				href={`${basePath}?page=${next}`}
				className="px-3 py-1 rounded border hover:bg-muted"
				aria-disabled={page === totalPages}
			>
				Вперед
			</Link>
		</div>
	)
}


