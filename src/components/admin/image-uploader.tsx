"use client"

import { useState } from "react"

interface Props {
	name: string
	defaultValue?: string
}

export function ImageUploader({ name, defaultValue }: Props) {
	const [url, setUrl] = useState<string>(defaultValue ?? "")
	const [uploading, setUploading] = useState(false)

	async function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0]
		if (!file) return
		
		setUploading(true)
		try {
			const form = new FormData()
			form.append("file", file)
			const res = await fetch("/api/upload", { method: "POST", body: form })
			
			if (!res.ok) {
				throw new Error(`HTTP error! status: ${res.status}`)
			}
			
			const text = await res.text()
			if (!text) {
				throw new Error("Empty response")
			}
			
			const data = JSON.parse(text)
			if (data.error) {
				throw new Error(data.error)
			}
			
			setUrl(data.url)
		} catch (error) {
			console.error("Upload error:", error)
			alert("Помилка завантаження файлу: " + (error instanceof Error ? error.message : "Unknown error"))
		} finally {
			setUploading(false)
		}
	}

	return (
		<div className="space-y-2">
			<input type="hidden" name={name} value={url} />
			<input type="file" accept="image/*" onChange={onFileChange} disabled={uploading} />
			{uploading && <p className="text-sm text-gray-500">Завантаження...</p>}
			{url ? (
				// eslint-disable-next-line @next/next/no-img-element
				<img src={url} alt="preview" className="max-h-40 rounded" />
			) : null}
		</div>
	)
}


