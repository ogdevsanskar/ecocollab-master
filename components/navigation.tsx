"use client"

import { useState, memo, useCallback } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { 
  Globe, 
  Menu, 
  X, 
  ChevronDown,
  BarChart3,
  Target,
  Users,
  Database,
  Map,
  Leaf,
  DollarSign,
  MessageSquare,
  BookOpen,
  Settings,
  Zap
} from "lucide-react"
import dynamic from "next/dynamic"
import SplineToggle from "./spline-toggle"

// Dynamically import WalletConnector to prevent SSR issues
const WalletConnector = dynamic(() => import("./wallet-connector").then(mod => ({ default: mod.WalletConnector })), {
  ssr: false,
  loading: () => (
    <div className="w-8 h-8 bg-gray-600 rounded animate-pulse"></div>
  )
})

const Navigation = memo(function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  const navGroups = [
    {
      label: "Overview",
      icon: BarChart3,
      items: [
        { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
      ]
    },
    {
      label: "Projects",
      icon: Target,
      items: [
        { href: "/projects", label: "Browse Projects", icon: Target },
        { href: "/projects/create", label: "Create Project", icon: Target },
      ]
    },
    {
      label: "Data & Analytics",
      icon: Database,
      items: [
        { href: "/data", label: "Data Hub", icon: Database },
        { href: "/data-integration", label: "API Integration", icon: Zap },
        { href: "/analytics", label: "Analytics", icon: BarChart3 },
        { href: "/reports", label: "Reports", icon: BookOpen },
      ]
    },
    {
      label: "Collaboration",
      icon: Users,
      items: [
        { href: "/collaboration", label: "Team Workspace", icon: Users },
        { href: "/community", label: "Community", icon: MessageSquare },
      ]
    },
    {
      label: "Resources",
      icon: BookOpen,
      items: [
        { href: "/maps", label: "Environmental Maps", icon: Map },
        { href: "/learning", label: "Learning Center", icon: BookOpen },
        { href: "/sustainability", label: "Sustainability Guide", icon: Leaf },
      ]
    },
    {
      label: "Finance",
      icon: DollarSign,
      items: [
        { href: "/funding", label: "Project Funding", icon: DollarSign },
      ]
    }
  ]

  const mainNavItems = [
    { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
    { href: "/projects", label: "Projects", icon: Target },
    { href: "/collaboration", label: "Collaborate", icon: Users },
    { href: "/data-integration", label: "Data", icon: Database },
    { href: "/funding", label: "Funding", icon: DollarSign },
  ]

  const handleDropdownToggle = useCallback((groupLabel: string) => {
    setOpenDropdown(prev => prev === groupLabel ? null : groupLabel)
  }, [])

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false)
    setOpenDropdown(null)
  }, [])

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev)
  }, [])

  return (
    <header className="border-b border-[#328CC1]/20 bg-black/20 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-r from-[#328CC1] to-[#145214] rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-[#F6F6F6]">EcoCollab</h1>
              <p className="text-xs text-[#328CC1]">Climate Action Platform</p>
            </div>
          </Link>

          {/* Main Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1">
            {mainNavItems.map((item) => {
              const IconComponent = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-all ${
                    pathname === item.href || pathname.startsWith(item.href + '/')
                      ? "bg-[#328CC1]/20 text-[#328CC1] font-medium" 
                      : "text-[#F6F6F6] hover:text-[#328CC1] hover:bg-[#328CC1]/10"
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
            
            {/* More Menu for Additional Pages */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center space-x-1 text-[#F6F6F6] hover:text-[#328CC1] hover:bg-[#328CC1]/10"
                onClick={() => handleDropdownToggle('more')}
              >
                <span>More</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'more' ? 'rotate-180' : ''}`} />
              </Button>
              
              {openDropdown === 'more' && (
                <div className="absolute top-full right-0 mt-2 w-64 bg-black/90 backdrop-blur-md border border-[#328CC1]/20 rounded-lg shadow-lg z-50">
                  <div className="p-2">
                    {navGroups.slice(2).map((group) => (
                      <div key={group.label} className="mb-3 last:mb-0">
                        <div className="flex items-center space-x-2 px-3 py-2 text-xs font-medium text-[#328CC1] uppercase tracking-wide">
                          <group.icon className="w-3 h-3" />
                          <span>{group.label}</span>
                        </div>
                        <div className="space-y-1">
                          {group.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className={`flex items-center space-x-2 px-3 py-2 rounded text-sm transition-colors ${
                                pathname === item.href
                                  ? "bg-[#328CC1]/20 text-[#328CC1]" 
                                  : "text-[#F6F6F6] hover:bg-[#328CC1]/10 hover:text-[#328CC1]"
                              }`}
                              onClick={() => setOpenDropdown(null)}
                            >
                              <item.icon className="w-4 h-4" />
                              <span>{item.label}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Compact Desktop Navigation (for medium screens) */}
          <nav className="hidden lg:flex xl:hidden items-center space-x-1">
            {mainNavItems.slice(0, 4).map((item) => {
              const IconComponent = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center px-2 py-2 rounded-md text-sm transition-all ${
                    pathname === item.href || pathname.startsWith(item.href + '/')
                      ? "bg-[#328CC1]/20 text-[#328CC1]" 
                      : "text-[#F6F6F6] hover:text-[#328CC1] hover:bg-[#328CC1]/10"
                  }`}
                  title={item.label}
                >
                  <IconComponent className="w-4 h-4" />
                </Link>
              )
            })}
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:block">
              <SplineToggle />
            </div>
            <WalletConnector />

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={toggleMobileMenu}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-[#328CC1]/20 pt-4">
            <div className="max-h-96 overflow-y-auto">
              {navGroups.map((group) => (
                <div key={group.label} className="mb-4">
                  <button
                    className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium text-[#328CC1] hover:bg-[#328CC1]/10 rounded"
                    onClick={() => handleDropdownToggle(group.label)}
                  >
                    <div className="flex items-center space-x-2">
                      <group.icon className="w-4 h-4" />
                      <span>{group.label}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === group.label ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {openDropdown === group.label && (
                    <div className="mt-2 ml-6 space-y-1">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`flex items-center space-x-2 px-3 py-2 rounded text-sm transition-colors ${
                            pathname === item.href
                              ? "bg-[#328CC1]/20 text-[#328CC1] font-medium" 
                              : "text-[#F6F6F6] hover:text-[#328CC1] hover:bg-[#328CC1]/10"
                          }`}
                          onClick={closeMobileMenu}
                        >
                          <item.icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Mobile Spline Toggle */}
              <div className="mt-4 px-3 sm:hidden">
                <SplineToggle />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
})

Navigation.displayName = 'Navigation'

export default Navigation
