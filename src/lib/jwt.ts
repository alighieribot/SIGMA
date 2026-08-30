import fastifyJwt from "@fastify/jwt"
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify"

export async function registerJwt(app: FastifyInstance) {
  await app.register(fastifyJwt as any, {
    secret:
      process.env.JWT_SECRET ??
      (() => {
        throw new Error("JWT_SECRET not set")
      })(),
    sign: {
      expiresIn: process.env.JWT_EXPIRES_IN ?? "8h",
      issuer: "sigma-api",
      audience: "sigma-client",
    },
    verify: {
      issuer: "sigma-api",
      audience: "sigma-client",
    },
  })
}

export async function verifyJWT(request: FastifyRequest, reply: FastifyReply) {
  try {
    await request.jwtVerify()
    reply.header("Cache-Control", "no-store")
  } catch {
    reply.status(401).send({
      statusCode: 401,
      error: "Unauthorized",
      message: "Token de autenticação ausente ou inválido.",
    })
  }
}
