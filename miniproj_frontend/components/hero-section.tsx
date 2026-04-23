"use client"

import { ArrowDown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

interface HeroSectionProps {
  onStartAnalysis: () => void
}

export function HeroSection({ onStartAnalysis }: HeroSectionProps) {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/farmland-hero.jpg')" }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-background" />
        {/* Blur Overlay */}
        <div className="absolute inset-0 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/20 backdrop-blur-xl border border-card/30 text-card mb-8">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">AI-Powered Agriculture</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-card mb-4 drop-shadow-2xl text-balance">
          {t("title")}
        </h1>

        {/* Subtitle */}
        <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-card/90 mb-4">
          {t("subtitle")}
        </h2>

        {/* Tagline */}
        <p className="text-lg md:text-xl text-card/80 mb-10 max-w-2xl mx-auto text-pretty">
          {t("tagline")}
        </p>

        {/* CTA Button */}
        <Button
          onClick={onStartAnalysis}
          size="lg"
          className="h-14 px-10 text-lg rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-2xl shadow-primary/40 transition-all duration-300 hover:scale-105 hover:shadow-primary/60"
        >
          {t("startAnalysis")}
          <ArrowDown className="w-5 h-5 ml-2 animate-bounce" />
        </Button>

        {/* Floating Elements */}
        <div className="absolute -left-10 top-1/3 w-20 h-20 rounded-full bg-accent/20 blur-2xl" />
        <div className="absolute -right-10 bottom-1/3 w-32 h-32 rounded-full bg-primary/20 blur-3xl" />
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-card/60">
        <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-card/40 flex justify-center pt-2">
          <div className="w-1.5 h-1.5 rounded-full bg-card/60 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
