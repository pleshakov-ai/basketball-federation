import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import { Toaster } from "sonner";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Баскетбольна Федерація України | 3x3 Basketball",
  description: "Офіційний сайт баскетбольної федерації України. Новини, турніри, команди та результати 3x3 баскетболу.",
  keywords: "баскетбол, 3x3, Україна, федерація, турніри, команди",
  openGraph: {
    title: "Баскетбольна Федерація України",
    description: "Офіційний сайт баскетбольної федерації України",
    type: "website",
    locale: "uk_UA",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);
  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <html lang="uk" suppressHydrationWarning>
      <body className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 antialiased">
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Header />
            <Breadcrumbs />
            <main className="flex-1 relative">
              {isAdmin ? (
                children
              ) : (
                <div className="max-w-screen-xl mx-auto px-4">
                  {children}
                </div>
              )}
            </main>
            {!isAdmin && <Footer />}
          </div>
          <Toaster position="top-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
