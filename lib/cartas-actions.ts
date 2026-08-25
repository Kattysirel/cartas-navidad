"use server"

import bcrypt from "bcryptjs"
import { Redis } from "@upstash/redis"
import { TABLES } from "./constants"
import { ActionResult, error, success } from "./utils"
import type { Carta } from "./cartas"

const IS_DEMO = !process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN

const redis = new Redis({
  url: process.env.KV_REST_API_URL || "",
  token: process.env.KV_REST_API_TOKEN || "",
})

// Registro tal como se guarda en Redis: incluye el hash de la contraseña.
// Este tipo nunca debe salir de este archivo "use server".
interface CartaRegistro extends Carta {
  passwordHash: string
}

const MENSAJE_ERROR = "Hmm... parece que el nombre o la respuesta secreta no coinciden. Intenta de nuevo con cariño."

export const verificarAcceso = async (nombre: string, password: string): Promise<ActionResult<Carta>> => {
  if (IS_DEMO) {
    return error("Falta configurar la base de datos (KV_REST_API_URL / KV_REST_API_TOKEN).")
  }

  if (!nombre.trim() || !password) {
    return error(MENSAJE_ERROR)
  }

  try {
    const todas = await redis.get<Record<string, CartaRegistro>>(TABLES.CARTAS)
    const registro = todas?.[nombre.trim().toLowerCase()]

    if (!registro) {
      return error(MENSAJE_ERROR)
    }

    const coincide = await bcrypt.compare(password, registro.passwordHash)
    if (!coincide) {
      return error(MENSAJE_ERROR)
    }

    return success<Carta>({ nombre: registro.nombre, carta: registro.carta })
  } catch (err) {
    return error(err instanceof Error ? err.message : "Error verificando el acceso")
  }
}
