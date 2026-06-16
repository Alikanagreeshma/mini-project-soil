"use client"

import { useEffect, useRef, useState } from "react"
import type { User } from "@supabase/supabase-js"

import { AuthModal } from "../components/auth-modal"
import { HeroSection } from "../components/hero-section"
import InputSection from "../components/input-section"
import { Navbar } from "../components/navbar"
import { ResultsSection } from "../components/results-section"
import { supabase } from "../lib/supabaseClient"

interface AnalysisResult {
  crop?: string
  fertilizer?: string
  error?: string
}

type SoilData = {
  nitrogen: string
  phosphorus: string
  potassium: string
  ph: string
  temperature: string
  moisture: string
  humidity: string
}

type SensorField = keyof Omit<SoilData, "ph">

export default function Home() {
  const inputRef = useRef<HTMLElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)
  const [isMounted, setIsMounted] = useState(false)
  const [soilData, setSoilData] = useState<SoilData>({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    ph: "",
    temperature: "",
    moisture: "",
    humidity: "",
  })
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isAutoFilling, setIsAutoFilling] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [authMode, setAuthMode] = useState<"login" | "register">("login")
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    setIsMounted(true)

    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      setUser(user)
    }

    getUser()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const handleChange = (field: keyof typeof soilData, value: string) => {
    if (!user) return

    setSoilData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleStart = () => {
    inputRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleAutoFill = async () => {
    if (!user) return

    const fields: SensorField[] = [
      "moisture",
      "temperature",
      "humidity",
      "nitrogen",
      "phosphorus",
      "potassium",
    ]

    setIsAutoFilling(true)

    try {
      const { data, error } = await supabase
        .from("sensor_data")
        .select("moisture, temperature, humidity, nitrogen, phosphorus, potassium, created_at")
        .order("created_at", { ascending: false })
        .limit(4)

      if (error) {
        throw error
      }

      const rows = [...(data ?? [])].reverse()

      if (rows.length === 0) {
        console.error("No sensor data found to auto-fill the form.")
        return
      }

      const averages = fields.reduce<Partial<Record<SensorField, string>>>(
        (values, field) => {
          const numericValues = rows
            .map((row) => Number(row[field]))
            .filter((value) => Number.isFinite(value))

          if (numericValues.length > 0) {
            const avg =
              numericValues.reduce((total, value) => total + value, 0) /
              numericValues.length

            values[field] = Number(avg.toFixed(2)).toString()
          }

          return values
        },
        {}
      )

      setSoilData((prev) => ({
        ...prev,
        ...averages,
      }))
    } catch (err) {
      console.error("Failed to auto-fill from sensor data:", err)
    } finally {
      setIsAutoFilling(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    setResult(null)
  }

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    setResult(null)

    try {
      const token = localStorage.getItem("token")
      const headers: HeadersInit = {
        "Content-Type": "application/json",
      }

      if (token) {
        headers.Authorization = `Bearer ${token}`
      }

      const res = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers,
        body: JSON.stringify({
          N: Number(soilData.nitrogen),
          P: Number(soilData.phosphorus),
          K: Number(soilData.potassium),
          temperature: Number(soilData.temperature),
          humidity: Number(soilData.humidity),
          moisture: Number(soilData.moisture),
          ph: Number(soilData.ph),
        }),
      })

      const data: AnalysisResult = await res.json()
      if (!res.ok) {
        throw new Error(data.error ?? "Unable to analyze soil data right now.")
      }
      setResult(data)
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }, 200)
    } catch (err) {
      console.error(err)
      setResult({
        error: err instanceof Error ? err.message : "Unable to analyze soil data right now.",
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  if (!isMounted) {
    return <main className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100" />
  }

  const npkLevels = {
    nitrogen: Number(soilData.nitrogen) || 0,
    phosphorus: Number(soilData.phosphorus) || 0,
    potassium: Number(soilData.potassium) || 0,
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <Navbar
        userEmail={user?.email ?? null}
        onLoginClick={() => {
          setAuthMode("login")
          setIsAuthOpen(true)
        }}
        onRegisterClick={() => {
          setAuthMode("register")
          setIsAuthOpen(true)
        }}
        onLogoutClick={handleLogout}
      />

      <HeroSection onStartAnalysis={handleStart} />

      <InputSection
        ref={inputRef}
        soilData={soilData}
        onChange={handleChange}
        onAutoFill={handleAutoFill}
        onAnalyze={handleAnalyze}
        isAuthenticated={Boolean(user)}
        isAutoFilling={isAutoFilling}
        isAnalyzing={isAnalyzing}
      />

      {result?.error ? (
        <section className="px-4 pb-16">
          <div className="mx-auto max-w-3xl rounded-3xl border border-destructive/20 bg-card px-6 py-8 text-center shadow-lg">
            <p className="text-lg font-medium text-destructive">{result.error}</p>
          </div>
        </section>
      ) : null}

      <div ref={resultsRef}>
        <ResultsSection
          recommendedCrop={result?.crop ?? ""}
          fertilizerSuggestion={result?.fertilizer ?? ""}
          npkLevels={npkLevels}
          isVisible={Boolean(result && !result.error)}
        />
      </div>

      <AuthModal
        mode={authMode}
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={(loggedInUser) => setUser(loggedInUser)}
        onSwitchMode={() =>
          setAuthMode(authMode === "login" ? "register" : "login")
        }
      />
    </main>
  )
}
