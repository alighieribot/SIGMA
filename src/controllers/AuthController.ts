import type { FastifyReply, FastifyRequest } from "fastify"
import { UserRepository } from "../repositories/UserRepository.js"
import { type LoginInput, loginSchema } from "../schemas/index.js"

const userRepository = new UserRepository()

export class AuthController {
  login = async (request: FastifyRequest, reply: FastifyReply) => {
    const { email, password }: LoginInput = loginSchema.parse(request.body)

    const user = await userRepository.findByEmail(email)

    const passwordMatch = await userRepository.verifyPasswordTimingSafe(password, user?.passwordHash ?? null)

    if (!user || !passwordMatch) {
      return reply.status(401).send({
        statusCode: 401,
        error: "Unauthorized",
        message: "Credenciais inválidas.",
      })
    }

    if (!user.isActive) {
      return reply.status(403).send({
        statusCode: 403,
        error: "Forbidden",
        message: "Usuário inativo.",
      })
    }

    const token = await reply.jwtSign({
      sub: user.id,
      iss: "sigma-api",
      aud: "sigma-client",
      username: user.username,
      email: user.emailValue,
      roleId: user.roleId,
      permissions: user.role?.permissions ?? [],
    })

    reply.header("Cache-Control", "no-store")
    return reply.status(200).send({ token })
  }

  me = async (request: FastifyRequest, reply: FastifyReply) => {
    const payload = request.user as { sub: string }
    const user = await userRepository.findById(payload.sub)
    if (!user) {
      return reply.status(404).send({ statusCode: 404, error: "Not Found", message: "Usuário não encontrado." })
    }
    const { passwordHash: _ph, ...sanitized } = user
    return reply.send(sanitized)
  }
}

export const authController = new AuthController()
