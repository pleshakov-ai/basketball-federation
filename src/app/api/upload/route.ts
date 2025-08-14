import { put } from "@vercel/blob"

export async function POST(request: Request) {
	try {
		const form = await request.formData()
		const file = form.get("file") as File | null
		
		if (!file) {
			return new Response(JSON.stringify({ error: "No file provided" }), { 
				status: 400,
				headers: { "Content-Type": "application/json" }
			})
		}

		// Validate file type
		if (!file.type.startsWith("image/")) {
			return new Response(JSON.stringify({ error: "File must be an image" }), { 
				status: 400,
				headers: { "Content-Type": "application/json" }
			})
		}

		// Validate file size (max 5MB)
		if (file.size > 5 * 1024 * 1024) {
			return new Response(JSON.stringify({ error: "File too large. Max size is 5MB" }), { 
				status: 400,
				headers: { "Content-Type": "application/json" }
			})
		}

		const blob = await put(`images/${Date.now()}-${file.name}`, file, { access: "public" })
		
		return new Response(JSON.stringify({ url: blob.url }), { 
			status: 200,
			headers: { "Content-Type": "application/json" }
		})
	} catch (error) {
		console.error("Upload API error:", error)
		return new Response(JSON.stringify({ error: "Internal server error" }), { 
			status: 500,
			headers: { "Content-Type": "application/json" }
		})
	}
}


