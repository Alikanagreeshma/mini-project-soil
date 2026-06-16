"use client"

import { forwardRef } from "react"
import {
  Beaker,
  Droplets,
  FlaskConical,
  Leaf,
  Sparkles,
  TestTube,
  Thermometer,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { useLanguage } from "@/lib/language-context"

interface SoilData {
  nitrogen: string
  phosphorus: string
  potassium: string
  ph: string
  temperature: string
  moisture: string
  humidity: string
}

interface InputSectionProps {
  soilData: SoilData
  onChange: (field: keyof SoilData, value: string) => void
  onAutoFill: () => void
  onAnalyze: () => void
  isAuthenticated: boolean
  isAutoFilling: boolean
  isAnalyzing: boolean
}

const InputSection = forwardRef<HTMLElement, InputSectionProps>(
  (
    {
      soilData,
      onChange,
      onAutoFill,
      onAnalyze,
      isAuthenticated,
      isAutoFilling,
      isAnalyzing,
    },
    ref
  ) => {
    const { t } = useLanguage()

    const inputFields = [
      {
        key: "nitrogen" as keyof SoilData,
        icon: FlaskConical,
        label: t("nitrogen"),
        hint: t("nitrogenHint"),
        color: "from-emerald-500/20 to-emerald-600/10",
        iconColor: "text-emerald-600",
      },
      {
        key: "phosphorus" as keyof SoilData,
        icon: Beaker,
        label: t("phosphorus"),
        hint: t("phosphorusHint"),
        color: "from-amber-500/20 to-amber-600/10",
        iconColor: "text-amber-600",
      },
      {
        key: "potassium" as keyof SoilData,
        icon: TestTube,
        label: t("potassium"),
        hint: t("potassiumHint"),
        color: "from-violet-500/20 to-violet-600/10",
        iconColor: "text-violet-600",
      },
      {
        key: "ph" as keyof SoilData,
        icon: Leaf,
        label: t("ph"),
        hint: t("phHint"),
        color: "from-green-500/20 to-green-600/10",
        iconColor: "text-green-600",
      },
      {
        key: "temperature" as keyof SoilData,
        icon: Thermometer,
        label: t("temperature"),
        hint: t("temperatureHint"),
        color: "from-red-500/20 to-red-600/10",
        iconColor: "text-red-500",
      },
      {
        key: "moisture" as keyof SoilData,
        icon: Droplets,
        label: t("moisture"),
        hint: t("moistureHint"),
        color: "from-blue-500/20 to-blue-600/10",
        iconColor: "text-blue-500",
      },
      {
        key: "humidity" as keyof SoilData,
        icon: Droplets,
        label: "Humidity",
        hint: "Enter humidity %",
        color: "from-cyan-500/20 to-cyan-600/10",
        iconColor: "text-cyan-500",
      },
    ]

    return (
      <section ref={ref} className="relative overflow-hidden bg-background px-4 py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary/8 via-accent/6 to-transparent" />

        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Smart Soil Analysis</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
              {t("inputTitle")}
            </h2>
            <p className="mx-auto max-w-2xl text-sm text-muted-foreground md:text-base">
              Enter your field values to get crop and fertilizer recommendations
              with a clear nutrient breakdown.
            </p>
            <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-primary" />
          </div>

          <div className="mb-8 flex flex-col items-center gap-3">
            {!isAuthenticated ? (
              <p className="text-sm font-medium text-red-500">
                Please login to use this feature
              </p>
            ) : null}

            <Button
              type="button"
              variant="outline"
              onClick={onAutoFill}
              disabled={!isAuthenticated || isAutoFilling}
              className="h-11 rounded-full px-6 text-sm font-semibold shadow-sm"
            >
              {isAutoFilling ? <Spinner /> : "Auto-Fill from Sensor Data"}
            </Button>
          </div>

          <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {inputFields.map((field) => {
              const Icon = field.icon

              return (
                <div
                  key={field.key}
                  className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/95 p-6 shadow-[0_20px_60px_-32px_rgba(17,24,39,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_24px_70px_-30px_rgba(34,84,61,0.45)]"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${field.color} opacity-80 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div className="relative flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/50 bg-white/70 shadow-sm backdrop-blur-sm">
                      <Icon className={`h-6 w-6 ${field.iconColor}`} />
                    </div>

                    <div className="flex-1 space-y-3">
                      <div>
                        <label className="text-sm font-semibold text-foreground">
                          {field.label}
                        </label>
                        <p className="mt-1 text-xs text-muted-foreground">{field.hint}</p>
                      </div>

                      <Input
                        type="number"
                        value={soilData[field.key]}
                        onChange={(e) => onChange(field.key, e.target.value)}
                        disabled={!isAuthenticated}
                        placeholder={field.hint}
                        className="h-12 rounded-2xl border-border/60 bg-white/75 px-4 text-sm shadow-sm transition-all duration-200 hover:border-primary/40 hover:bg-slate-100 focus-visible:border-primary focus-visible:bg-slate-100 focus-visible:ring-primary/20"
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex justify-center">
            <Button
              onClick={onAnalyze}
              disabled={isAnalyzing}
              className="h-12 rounded-full px-8 text-sm font-semibold shadow-lg shadow-primary/20"
            >
              {isAnalyzing ? <Spinner /> : t("analyze")}
            </Button>
          </div>
        </div>
      </section>
    )
  }
)

export default InputSection
