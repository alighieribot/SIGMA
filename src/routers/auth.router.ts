import type { FastifyInstance } from "fastify"
import { authController } from "../controllers/AuthController.js"
import { verifyJWT } from "../lib/jwt.js"
import { authSchemas } from "../schemas/openapi/auth.schema.js"

async function authRoutes(fastify: FastifyInstance) {
  fastify.post(
    "/login",
    {
      schema: authSchemas.login,
      config: {
        rateLimit: {
          max: 10,
          timeWindow: "1 minute",
          errorResponseBuilder: (_request: unknown, context: { after: string }) => ({
            statusCode: 429,
            error: "Too Many Requests",
            message: `Muitas tentativas de login. Tente novamente em ${context.after}.`,
          }),
        },
      },
    },
    authController.login,
  )

  fastify.get("/me", { schema: authSchemas.me, preHandler: [verifyJWT] }, authController.me)
}

export default authRoutes
