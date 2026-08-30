import { timingSafeEqual } from "node:crypto"
import type { FastifyReply, FastifyRequest } from "fastify"

export type JWTPayload = {
  sub: string
  iss: string
  aud: string
  username: string
  email: string
  roleId: string
  permissions: string[]
}

export function requirePermission(...allowed: string[]) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const user = request.user as JWTPayload
    const perms: string[] = user.permissions ?? []

    if (perms.includes("ALL")) return

    const hasPermission = allowed.some((p) => perms.includes(p))
    if (!hasPermission) {
      return reply.status(403).send({
        statusCode: 403,
        error: "Forbidden",
        message: "Permissão insuficiente.",
      })
    }
  }
}

export function timingSafeStringEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  return timingSafeEqual(bufA, bufB)
}
