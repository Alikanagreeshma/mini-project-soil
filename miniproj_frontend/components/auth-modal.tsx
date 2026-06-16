"use client"

import { X, Mail, Lock, User, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/lib/language-context"
import { useState } from "react"
import type { User as SupabaseUser } from "@supabase/supabase-js"
import { supabase } from "@/lib/supabaseClient"   // ✅ ADD THIS

interface AuthModalProps {
  mode: "login" | "register"
  isOpen: boolean
  onClose: () => void
  onAuthSuccess: (user: SupabaseUser) => void
  onSwitchMode: () => void
}

export function AuthModal({
  mode,
  isOpen,
  onClose,
  onAuthSuccess,
  onSwitchMode,
}: AuthModalProps) {
  const { t } = useLanguage()
  const [isLoading, setIsLoading] = useState(false)

  // ✅ ADD STATE
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")

  if (!isOpen) return null

  // ✅ REAL AUTH FUNCTION
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      let result

      if (mode === "login") {
        result = await supabase.auth.signInWithPassword({
          email,
          password
        })
      } else {
        result = await supabase.auth.signUp({
          email,
          password
        })
      }

      if (result.error) {
        alert(result.error.message)
      } else {
        if (result.data.user) {
          onAuthSuccess(result.data.user)
        }
        alert(mode === "login" ? "Login successful ✅" : "Registered successfully ✅")
        onClose()
      }

    } catch (err) {
      alert("Something went wrong")
    }

    setIsLoading(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-card/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-border/50 overflow-hidden">

        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 p-2">
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Header */}
        <div className="p-8 text-center">
          <Leaf className="w-8 h-8 mx-auto text-primary mb-2" />
          <h2 className="text-xl font-bold">
            {mode === "login" ? "Login" : "Register"}
          </h2>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="p-8 space-y-4">

          {mode === "register" && (
            <Input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Loading..." : mode === "login" ? "Login" : "Register"}
          </Button>

          <div className="text-center text-sm">
            {mode === "login" ? "No account?" : "Already have account?"}
            <button onClick={onSwitchMode} type="button" className="ml-1 text-primary">
              {mode === "login" ? "Register" : "Login"}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
