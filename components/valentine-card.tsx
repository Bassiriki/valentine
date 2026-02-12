"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { RoseBouquet } from "./rose-bouquet"
import { Heart } from "lucide-react"

export function ValentineCard() {
  const [saidYes, setSaidYes] = useState(false)
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })
  const [hasMovedNo, setHasMovedNo] = useState(false)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const noButtonRef = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const moveNoButton = useCallback(() => {
    if (!containerRef.current) return
    const container = containerRef.current.getBoundingClientRect()
    const maxX = container.width - 120
    const maxY = container.height - 50
    const newX = Math.random() * maxX - maxX / 2
    const newY = Math.random() * maxY - maxY / 2
    setNoPosition({ x: newX, y: newY })
    setHasMovedNo(true)
  }, [])

  const handleYes = async () => {
    setSaidYes(true)
    setShowConfetti(true)
    setSending(true)

    try {
      await fetch("/api/valentine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answer: "OUI" }),
      })
      setSent(true)
    } catch {
      setSent(true)
    } finally {
      setSending(false)
    }
  }

  const [typedText, setTypedText] = useState("")
  const fullText = "Fatoumata ..."
  const [showQuestion, setShowQuestion] = useState(false)
  const [showButtons, setShowButtons] = useState(false)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i))
        i++
      } else {
        clearInterval(interval)
        setTimeout(() => setShowQuestion(true), 400)
        setTimeout(() => setShowButtons(true), 1200)
      }
    }, 120)
    return () => clearInterval(interval)
  }, [])

  if (saidYes) {
    return (
      <div className="relative flex flex-col items-center gap-6 text-center">
        {showConfetti && <ConfettiBurst />}
        <div className="animate-bounce-slow">
          <Heart className="h-20 w-20 text-primary fill-primary" />
        </div>
        <h1 className="font-serif text-5xl md:text-7xl text-foreground animate-fade-in">
          {"Merci mon amour !"}
        </h1>
        <div className="flex gap-4">
          <RoseBouquet className="animate-fade-in-delay" />
          <RoseBouquet className="animate-fade-in-delay scale-x-[-1]" />
        </div>
        <p className="text-xl md:text-2xl text-muted-foreground animate-fade-in-delay max-w-md leading-relaxed">
          {"Je savais que tu dirais oui ! Tu fais de moi la personne la plus heureuse du monde."}
        </p>
        <div className="flex gap-2 items-center text-primary animate-fade-in-delay">
          <Heart className="h-5 w-5 fill-primary" />
          <Heart className="h-7 w-7 fill-primary" />
          <Heart className="h-5 w-5 fill-primary" />
        </div>
        {sending && (
          <p className="text-sm text-muted-foreground animate-pulse">
            {"Envoi de la notification..."}
          </p>
        )}
        {sent && (
          <p className="text-sm text-muted-foreground animate-fade-in">
            {"Notification envoyée avec succes !"}
          </p>
        )}
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative flex flex-col items-center gap-6 text-center px-4">
      <div className="animate-pulse-slow">
        <Heart className="h-16 w-16 text-primary fill-primary" />
      </div>

      <div className="flex gap-3 mb-2">
        <RoseBouquet className="animate-sway" />
        <RoseBouquet className="animate-sway-reverse scale-x-[-1]" />
      </div>

      <h1 className="font-serif text-4xl md:text-6xl text-foreground min-h-[1.2em]">
        {typedText}
        <span className="animate-blink">|</span>
      </h1>

      <div
        className={`transition-all duration-700 ${showQuestion ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
      >
        <h2 className="font-serif text-3xl md:text-5xl text-primary text-balance leading-relaxed">
          {"Veux-tu être ma Valentine ?"}
        </h2>
      </div>

      <div className="flex items-center gap-2 my-2" aria-hidden="true">
        <span className="block h-px w-16 bg-primary/30" />
        <Heart className="h-4 w-4 text-primary/50 fill-primary/50" />
        <span className="block h-px w-16 bg-primary/30" />
      </div>

      <div
        className={`flex gap-8 items-center mt-4 transition-all duration-700 ${showButtons ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
      >
        <button
          onClick={handleYes}
          className="group relative px-10 py-4 bg-primary text-primary-foreground font-bold text-xl rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-ring/50"
        >
          <span className="relative z-10 flex items-center gap-2">
            <Heart className="h-5 w-5 fill-primary-foreground group-hover:animate-pulse" />
            Oui
            <Heart className="h-5 w-5 fill-primary-foreground group-hover:animate-pulse" />
          </span>
          <span className="absolute inset-0 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>

        <button
          ref={noButtonRef}
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          onClick={moveNoButton}
          className="px-8 py-3 border-2 border-border text-muted-foreground font-semibold text-lg rounded-full transition-all duration-200 hover:border-primary/30 select-none"
          style={{
            transform: hasMovedNo
              ? `translate(${noPosition.x}px, ${noPosition.y}px)`
              : "translate(0, 0)",
            transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
          aria-label="Non - ce bouton s'enfuit !"
        >
          Non
        </button>
      </div>

      {hasMovedNo && (
        <p className="text-sm text-muted-foreground animate-fade-in mt-2 italic">
          {"Hehe... ce n'est pas une option !"}
        </p>
      )}
    </div>
  )
}

function ConfettiBurst() {
  const [particles, setParticles] = useState<
    { id: number; x: number; y: number; color: string; size: number; delay: number }[]
  >([])

  useEffect(() => {
    const colors = ["#f472b6", "#ec4899", "#fb7185", "#f43f5e", "#fda4af", "#fbbf24", "#f97316"]
    const generated = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 600,
      y: -(Math.random() * 400 + 100),
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 6 + Math.random() * 10,
      delay: Math.random() * 0.5,
    }))
    setParticles(generated)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 flex items-center justify-center z-50" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full animate-confetti"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            "--confetti-x": `${p.x}px`,
            "--confetti-y": `${p.y}px`,
            animationDelay: `${p.delay}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}
