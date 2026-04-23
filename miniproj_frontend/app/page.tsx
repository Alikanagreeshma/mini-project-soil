"use client"

import { useEffect, useRef, useState } from "react"

import { AuthModal } from "../components/auth-modal"
import { HeroSection } from "../components/hero-section"
import InputSection from "../components/input-section"
import { Navbar } from "../components/navbar"
import { ResultsSection } from "../components/results-section"

interface AnalysisResult {
  crop?: string
  fertilizer?: string
  error?: string
}

export default function Home() {
  const inputRef = useRef<HTMLElement>(null)
  const [isMounted, setIsMounted] = useState(false)
  const [soilData, setSoilData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    ph: "",
    temperature: "",
    moisture: "",
    humidity: "",
  })
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [authMode, setAuthMode] = useState<"login" | "register">("login")
  const [isAuthOpen, setIsAuthOpen] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleChange = (field: keyof typeof soilData, value: string) => {
    setSoilData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleStart = () => {
    inputRef.current?.scrollIntoView({ behavior: "smooth" })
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
    return <main className="min-h-screen bg-background" />
  }

  const npkLevels = {
    nitrogen: Number(soilData.nitrogen) || 0,
    phosphorus: Number(soilData.phosphorus) || 0,
    potassium: Number(soilData.potassium) || 0,
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar
        onLoginClick={() => {
          setAuthMode("login")
          setIsAuthOpen(true)
        }}
        onRegisterClick={() => {
          setAuthMode("register")
          setIsAuthOpen(true)
        }}
      />

      <HeroSection onStartAnalysis={handleStart} />

      <InputSection
        ref={inputRef}
        soilData={soilData}
        onChange={handleChange}
        onAnalyze={handleAnalyze}
        isAnalyzing={isAnalyzing}
      />

      {result?.error ? (
        <section className="px-4 pb-16">
          <div className="mx-auto max-w-3xl rounded-3xl border border-destructive/20 bg-card px-6 py-8 text-center shadow-lg">
            <p className="text-lg font-medium text-destructive">{result.error}</p>
          </div>
        </section>
      ) : null}

      <ResultsSection
        recommendedCrop={result?.crop ?? ""}
        fertilizerSuggestion={result?.fertilizer ?? ""}
        npkLevels={npkLevels}
        isVisible={Boolean(result && !result.error)}
      />

      <AuthModal
        mode={authMode}
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSwitchMode={() =>
          setAuthMode(authMode === "login" ? "register" : "login")
        }
      />
    </main>
  )
}
