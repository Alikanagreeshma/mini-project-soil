"use client"

import { Leaf, Globe, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useLanguage, languageNames, type Language } from "@/lib/language-context"
import { useState } from "react"

interface NavbarProps {
  userEmail: string | null
  onLoginClick: () => void
  onRegisterClick: () => void
  onLogoutClick: () => void
}

export function Navbar({
  userEmail,
  onLoginClick,
  onRegisterClick,
  onLogoutClick,
}: NavbarProps) {
  const { language, setLanguage, t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-card/70 border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">SoilSense</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 rounded-full px-4 border-border/50 bg-card/50 hover:bg-secondary">
                  <Globe className="w-4 h-4" />
                  <span>{languageNames[language]}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-2xl border-border/50 bg-card/95 backdrop-blur-xl">
                {Object.entries(languageNames).map(([code, name]) => (
                  <DropdownMenuItem
                    key={code}
                    onClick={() => setLanguage(code as Language)}
                    className={`cursor-pointer rounded-xl ${language === code ? "bg-primary/10 text-primary" : ""}`}
                  >
                    {name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Auth Buttons */}
            {userEmail ? (
              <div className="flex items-center gap-3">
                <span className="max-w-48 truncate text-sm font-medium text-foreground">
                  {userEmail}
                </span>
                <Button
                  variant="outline"
                  onClick={onLogoutClick}
                  className="rounded-full px-6 hover:bg-secondary"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={onLoginClick}
                  className="rounded-full px-6 hover:bg-secondary"
                >
                  {t("login")}
                </Button>
                <Button
                  onClick={onRegisterClick}
                  className="rounded-full px-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25"
                >
                  {t("register")}
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-xl hover:bg-secondary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-card/95 backdrop-blur-xl border-b border-border/50 p-4 space-y-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-start gap-2 rounded-xl">
                <Globe className="w-4 h-4" />
                <span>{languageNames[language]}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[calc(100vw-2rem)] rounded-2xl">
              {Object.entries(languageNames).map(([code, name]) => (
                <DropdownMenuItem
                  key={code}
                  onClick={() => setLanguage(code as Language)}
                  className={`cursor-pointer ${language === code ? "bg-primary/10 text-primary" : ""}`}
                >
                  {name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {userEmail ? (
            <>
              <div className="truncate rounded-xl bg-secondary px-4 py-3 text-sm font-medium text-foreground">
                {userEmail}
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  onLogoutClick()
                  setMobileMenuOpen(false)
                }}
                className="w-full rounded-xl"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                onClick={() => {
                  onLoginClick()
                  setMobileMenuOpen(false)
                }}
                className="w-full rounded-xl"
              >
                {t("login")}
              </Button>
              <Button
                onClick={() => {
                  onRegisterClick()
                  setMobileMenuOpen(false)
                }}
                className="w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {t("register")}
              </Button>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
