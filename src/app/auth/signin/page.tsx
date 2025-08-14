"use client"

import { signIn } from "next-auth/react"
import { useState } from "react"

export default function SignInPage() {
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault()
		await signIn("credentials", { email, password, callbackUrl: "/" })
	}

	async function loginAsAdmin() {
		await signIn("credentials", { 
			email: "admin@basketball.ua", 
			password: "demo", 
			callbackUrl: "/" 
		})
	}

	return (
		<div className="container mx-auto px-4 py-16 max-w-md">
			<h1 className="text-2xl font-bold mb-6">Увійти</h1>
			
			{/* Демо вхід */}
			<div className="mb-6 p-4 bg-blue-50 rounded border">
				<h3 className="font-medium mb-2">Демо доступ:</h3>
				<button 
					onClick={loginAsAdmin}
					className="w-full px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
				>
					Увійти як адміністратор
				</button>
				<p className="text-xs text-gray-600 mt-2">
					Email: admin@basketball.ua (будь-який пароль)
				</p>
			</div>

			{/* Звичайна форма */}
			<form onSubmit={onSubmit} className="space-y-4">
				<div>
					<label className="block text-sm mb-1">Email</label>
					<input 
						className="w-full border rounded px-3 py-2" 
						value={email} 
						onChange={(e) => setEmail(e.target.value)}
						placeholder="admin@basketball.ua" 
					/>
				</div>
				<div>
					<label className="block text-sm mb-1">Пароль</label>
					<input 
						type="password" 
						className="w-full border rounded px-3 py-2" 
						value={password} 
						onChange={(e) => setPassword(e.target.value)}
						placeholder="будь-який пароль"
					/>
				</div>
				<button type="submit" className="w-full px-4 py-2 rounded bg-primary text-primary-foreground">
					Увійти
				</button>
			</form>
		</div>
	)
}


