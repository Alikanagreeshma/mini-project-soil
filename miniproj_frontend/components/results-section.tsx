"use client"

import { Leaf, Droplets, TrendingUp, Sparkles } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { useLanguage } from "@/lib/language-context"

interface NPKLevels {
  nitrogen: number
  phosphorus: number
  potassium: number
}

interface ResultsSectionProps {
  recommendedCrop: string
  fertilizerSuggestion: string
  npkLevels: NPKLevels
  isVisible: boolean
}

export function ResultsSection({
  recommendedCrop,
  fertilizerSuggestion,
  npkLevels,
  isVisible,
}: ResultsSectionProps) {
  const { t } = useLanguage()

  if (!isVisible) return null

  const getStatusColor = (value: number) => {
    if (value < 40) return "bg-red-500"
    if (value < 70) return "bg-amber-500"
    return "bg-emerald-500"
  }

  const getStatusText = (value: number) => {
    if (value < 40) return t("low")
    if (value < 70) return t("optimal")
    return t("high")
  }

  const npkItems = [
    { label: t("nitrogen"), value: npkLevels.nitrogen, key: "N" },
    { label: t("phosphorus"), value: npkLevels.phosphorus, key: "P" },
    { label: t("potassium"), value: npkLevels.potassium, key: "K" },
  ]

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Analysis Complete</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-balance">
            {t("resultsTitle")}
          </h2>
          <div className="w-24 h-1 bg-primary rounded-full mx-auto" />
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recommended Crop Card */}
          <div className="relative overflow-hidden bg-card rounded-3xl p-8 border border-border/50 shadow-xl">
            {/* Decorative Background */}
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Leaf className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {t("recommendedCrop")}
                  </h3>
                  <p className="text-sm text-muted-foreground">Based on your soil analysis</p>
                </div>
              </div>

              <div className="bg-primary/5 rounded-2xl p-6 border border-primary/20">
                <p className="text-3xl md:text-4xl font-bold text-primary text-balance">
                  {recommendedCrop}
                </p>
              </div>
            </div>
          </div>

          {/* Fertilizer Suggestion Card */}
          <div className="relative overflow-hidden bg-card rounded-3xl p-8 border border-border/50 shadow-xl">
            {/* Decorative Background */}
            <div className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-accent/30 blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-accent/30 flex items-center justify-center">
                  <Droplets className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {t("fertilizerSuggestion")}
                  </h3>
                  <p className="text-sm text-muted-foreground">Optimal fertilizer for your crop</p>
                </div>
              </div>

              <div className="bg-accent/20 rounded-2xl p-6 border border-accent/30">
                <p className="text-xl md:text-2xl font-semibold text-foreground text-pretty">
                  {fertilizerSuggestion}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* NPK Levels Card */}
        <div className="bg-card rounded-3xl p-8 border border-border/50 shadow-xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">{t("npkLevels")}</h3>
              <p className="text-sm text-muted-foreground">Nutrient analysis breakdown</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {npkItems.map((item) => (
              <div key={item.key} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-sm font-bold text-primary">
                      {item.key}
                    </span>
                    <span className="font-medium text-foreground">{item.label}</span>
                  </div>
                  <span className="text-sm font-semibold text-muted-foreground">
                    {item.value}%
                  </span>
                </div>
                <div className="relative">
                  <Progress
                    value={item.value}
                    className="h-3 rounded-full bg-secondary"
                  />
                  <div
                    className={`absolute top-0 left-0 h-3 rounded-full transition-all duration-500 ${getStatusColor(item.value)}`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs">
                  <span className={`px-2 py-1 rounded-full font-medium ${
                    getStatusColor(item.value) === "bg-emerald-500"
                      ? "bg-emerald-100 text-emerald-700"
                      : getStatusColor(item.value) === "bg-amber-500"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-red-100 text-red-700"
                  }`}>
                    {getStatusText(item.value)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
