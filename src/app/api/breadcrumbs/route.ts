import { NextRequest, NextResponse } from "next/server"
import { getBreadcrumbData } from "@/lib/breadcrumbs"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const pathname = searchParams.get("pathname")
    
    if (!pathname) {
      return NextResponse.json({ error: "Pathname is required" }, { status: 400 })
    }
    
    const breadcrumbData = await getBreadcrumbData(pathname)
    
    return NextResponse.json(breadcrumbData)
  } catch (error) {
    console.error("Error in breadcrumbs API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
