"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useSession, signOut } from "next-auth/react"
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Button,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Avatar,
} from "@heroui/react"
import { UserIcon, LogOutIcon, SettingsIcon } from "lucide-react"

export function Header() {
  const { data: session } = useSession()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const menuItems = [
    { name: "Головна", href: "/" },
    { name: "Новини", href: "/news" },
    { name: "Чемпіонати", href: "/championships" },
    { name: "Команди", href: "/teams" },
    { name: "Розклад", href: "/schedule" },
    { name: "Статистика", href: "/stats" },
  ]

  const isAdmin = session?.user?.role === "ADMIN"

  return (
    <Navbar
      onMenuOpenChange={setIsMenuOpen}
      className="glass-morphism border-b border-white/20"
      maxWidth="xl"
      height="80px"
    >
            {/* Logo */}
      <NavbarContent>
        {mounted && isMobile && (
          <NavbarMenuToggle
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="text-primary"
          />
        )}
        <NavbarBrand>
          <Link href={isAdmin ? "/admin" : "/"} className="flex items-center hover:scale-105 transition-transform">
            <Image
              src="/logo.png"
              alt="Basketball Federation Logo"
              width={50}
              height={50}
              className="rounded-lg"
            />
          </Link>
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop Navigation Menu - Hidden for Admin */}
      {mounted && !isMobile && !isAdmin && (
        <NavbarContent className="flex gap-8" justify="center">
          {menuItems.slice(1).map((item) => (
            <NavbarItem key={item.name}>
              <Link
                href={item.href}
                className="font-medium text-gray-800 dark:text-gray-200 hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-black/10 dark:hover:bg-white/10"
              >
                {item.name}
              </Link>
            </NavbarItem>
          ))}
        </NavbarContent>
      )}

      {/* Admin Title for Desktop */}
      {mounted && !isMobile && isAdmin && (
        <NavbarContent className="flex gap-8" justify="center">
          <NavbarItem>
            <h1 className="text-xl font-bold text-primary">Адміністрування</h1>
          </NavbarItem>
        </NavbarContent>
      )}

      {/* Right Side Actions - Only Admin Menu */}
      <NavbarContent justify="end">
        {session && session.user.role === "ADMIN" && (
          <NavbarItem>
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  className="transition-transform"
                  color="primary"
                  name={session.user?.email?.[0]?.toUpperCase() || "U"}
                  size="sm"
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="profile" className="h-14 gap-2">
                  <p className="font-semibold">Увійшли як</p>
                  <p className="font-semibold">{session.user?.email}</p>
                </DropdownItem>
                <DropdownItem key="admin" startContent={<SettingsIcon size={16} />}>
                  <Link href="/admin">Адміністрування</Link>
                </DropdownItem>
                <DropdownItem key="profile_settings" startContent={<UserIcon size={16} />}>
                  Профіль
                </DropdownItem>
                <DropdownItem
                  key="logout"
                  color="danger"
                  startContent={<LogOutIcon size={16} />}
                  onClick={() => signOut()}
                >
                  Вийти
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>
        )}
      </NavbarContent>

      {/* Mobile Menu */}
      {mounted && isMobile && (
        <NavbarMenu className="glass-morphism pt-6">
          {/* Show regular menu for non-admin users */}
          {!isAdmin && menuItems.map((item, index) => (
            <NavbarMenuItem key={`${item.name}-${index}`}>
              <Link
                className="w-full text-lg font-medium text-gray-800 dark:text-gray-200 hover:text-primary transition-colors py-2"
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            </NavbarMenuItem>
          ))}
          
          {/* Show admin title for admin users */}
          {isAdmin && (
            <NavbarMenuItem>
              <h1 className="text-xl font-bold text-primary py-2">Адміністрування</h1>
            </NavbarMenuItem>
          )}
          
          {/* Mobile Admin Menu */}
          {session && session.user.role === "ADMIN" && (
            <NavbarMenuItem className="pt-4 border-t border-divider">
              <div className="space-y-2">
                <p className="text-sm text-gray-700 dark:text-gray-300">Увійшли як: {session.user?.email}</p>
                <Button
                  as={Link}
                  href="/admin"
                  variant="flat"
                  size="sm"
                  fullWidth
                  startContent={<SettingsIcon size={16} />}
                >
                  Адміністрування
                </Button>
                <Button
                  color="danger"
                  variant="flat"
                  size="sm"
                  fullWidth
                  startContent={<LogOutIcon size={16} />}
                  onClick={() => signOut()}
                >
                  Вийти
                </Button>
              </div>
            </NavbarMenuItem>
          )}
        </NavbarMenu>
      )}
    </Navbar>
  )
}
