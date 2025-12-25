"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Background } from "@/components/background"
import { Snowfall } from "@/components/snowfall"
import { Button } from "@/components/ui/button"
import type { Carta } from "@/lib/cartas"
import { motion } from "framer-motion"
import Image from "next/image"

export default function CartaPage() {
  const [carta, setCarta] = useState<Carta | null>(null)
  const router = useRouter()

  useEffect(() => {
    const cartaData = sessionStorage.getItem("cartaActual")
    if (!cartaData) {
      router.push("/")
    } else {
      setCarta(JSON.parse(cartaData))
    }
  }, [router])

  const handleVolver = () => {
    sessionStorage.removeItem("cartaActual")
    router.push("/")
  }

  if (!carta) {
    return null
  }

  return (
    <main className="relative min-h-screen w-full overflow-auto">
      <Background src="/navidad.jpg" />
      <Snowfall />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-3xl"
        >
          <div className="backdrop-blur-xl bg-white/95 border-2 border-white/30 rounded-3xl p-8 md:p-12 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-red-700 mb-8 text-center font-serif italic">
              Para {carta.nombre}
            </h2>

            <div className="space-y-8 text-gray-800">
              {carta.carta.paragraphs.map((paragraph, index) => (
                <div key={index} className="space-y-6">
                  <p className="text-lg md:text-xl leading-relaxed text-justify">{paragraph.text}</p>

                  {paragraph.images && paragraph.images.length > 0 && (
                    <div className="grid grid-cols-2 gap-4">
                      {paragraph.images.map((image, imgIndex) => (
                        <div
                          key={imgIndex}
                          className="relative aspect-square rounded-2xl overflow-hidden shadow-lg border-4 border-white/50"
                        >
                          <Image
                            src={image || "/placeholder.svg"}
                            alt={`Recuerdo ${imgIndex + 1}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <Button
                onClick={handleVolver}
                className="h-12 px-8 text-lg font-semibold bg-green-700 hover:bg-green-800 text-white shadow-lg"
              >
                Volver al inicio
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
