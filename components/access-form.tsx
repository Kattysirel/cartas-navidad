"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { cartas } from "@/lib/cartas"

export function AccessForm() {
  const [nombre, setNombre] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const carta = cartas.find((c) => c.nombre.toLowerCase() === nombre.toLowerCase() && c.password === password)

    if (carta) {
      sessionStorage.setItem("cartaActual", JSON.stringify(carta))
      router.push("/carta")
    } else {
      setError("Hmm... parece que el nombre o la respuesta secreta no coinciden. Intenta de nuevo con cariño.")
    }
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 w-full px-6">
      {/* Title with glow effect */}
      <h1 className="text-7xl md:text-8xl font-serif italic text-white animate-pulse-glow font-[var(--font-instrument-serif)]">
        Feliz Navidad
      </h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-lg">
        <input
          type="text"
          placeholder="Tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="w-full h-14 px-6 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white placeholder:text-white/70 text-base focus:outline-none focus:ring-2 focus:ring-white/50"
        />

        <input
          type="password"
          placeholder="Respuesta secreta"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full h-14 px-6 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white placeholder:text-white/70 text-base focus:outline-none focus:ring-2 focus:ring-white/50"
        />

        <button
          type="submit"
          className="w-full h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white text-base font-medium hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
        >
          Ver mi carta
        </button>
      </form>

      {error && (
        <div className="backdrop-blur-xl bg-red-500/20 border-2 border-red-300/30 rounded-2xl p-4 text-center max-w-md">
          <p className="text-white text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Description text */}
      <p className="text-white text-center text-base md:text-lg drop-shadow-lg max-w-md font-bold">
        Una carta especial te espera esta Navidad. Ingresa tu nombre y tu respuesta secreta para descubrirla.
      </p>
    </div>
  )
}
