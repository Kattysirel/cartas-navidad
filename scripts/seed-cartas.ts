// Migra data/cartas-seed.json (ignorado por git) a Redis, hasheando las
// contraseñas con bcrypt. Correr una sola vez (o cada vez que cambie el
// contenido de las cartas) con:
//
//   npm run seed
//
// Necesita KV_REST_API_URL y KV_REST_API_TOKEN en .env.local.

import "dotenv/config"
import { readFileSync, existsSync } from "fs"
import { join } from "path"
import bcrypt from "bcryptjs"
import { Redis } from "@upstash/redis"
import { TABLES } from "../lib/constants"

interface CartaSeed {
  nombre: string
  password: string
  carta: {
    paragraphs: Array<{ text: string; images?: string[] }>
  }
}

async function main() {
  const seedPath = join(__dirname, "..", "data", "cartas-seed.json")

  if (!existsSync(seedPath)) {
    console.error(`No se encontró ${seedPath}.`)
    console.error("Creá ese archivo con el mismo formato que tenía lib/cartas.ts antes de la migración.")
    process.exit(1)
  }

  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    console.error("Faltan KV_REST_API_URL / KV_REST_API_TOKEN en .env.local.")
    process.exit(1)
  }

  const cartas: CartaSeed[] = JSON.parse(readFileSync(seedPath, "utf-8"))

  const redis = new Redis({
    url: process.env.KV_REST_API_URL,
    token: process.env.KV_REST_API_TOKEN,
  })

  const registro: Record<string, { nombre: string; passwordHash: string; carta: CartaSeed["carta"] }> = {}

  for (const c of cartas) {
    const passwordHash = await bcrypt.hash(c.password, 10)
    registro[c.nombre.toLowerCase()] = { nombre: c.nombre, passwordHash, carta: c.carta }
  }

  await redis.set(TABLES.CARTAS, registro)

  console.log(`Listo: ${cartas.length} cartas migradas a Redis (clave "${TABLES.CARTAS}").`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
