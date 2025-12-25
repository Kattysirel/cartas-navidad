"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { cartas } from "@/lib/cartas"
import { motion } from "framer-motion"

export function ChristmasForm() {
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl">
          <div className="space-y-4">
            <div>
              <Input
                type="text"
                placeholder="Tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
                className="bg-white/80 border-white/40 text-gray-700 placeholder:text-gray-500 h-12 text-base rounded-xl"
              />
            </div>
            <div>
              <Input
                type="password"
                placeholder="Respuesta secreta"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-white/80 border-white/40 text-gray-700 placeholder:text-gray-500 h-12 text-base rounded-xl"
              />
            </div>
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="backdrop-blur-xl bg-red-500/20 border-2 border-red-300/30 rounded-2xl p-4 text-center"
          >
            <p className="text-white text-sm font-medium">{error}</p>
          </motion.div>
        )}

        <Button
          type="submit"
          className="h-12 text-base font-medium bg-red-600 hover:bg-red-700 text-white shadow-lg rounded-xl border-none"
        >
          Ver mi carta
        </Button>
      </form>
    </motion.div>
  )
}
