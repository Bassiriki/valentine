import { FloatingHearts } from "@/components/floating-hearts"
import { FlowerPetals } from "@/components/flower-petals"
import { Sparkles } from "@/components/sparkles"
import { ValentineCard } from "@/components/valentine-card"

export default function ValentinePage() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <FloatingHearts />
      <FlowerPetals />
      <Sparkles />

      <div className="relative z-10 w-full max-w-2xl mx-auto py-12 px-4">
        <div className="bg-card/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-border/50 p-8 md:p-12">
          <ValentineCard />
        </div>
      </div>
    </main>
  )
}
