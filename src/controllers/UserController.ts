import type { FastifyReply, FastifyRequest } from "fastify"
import { UserRepository } from "../repositories/UserRepository.js"
import {
  type CreateUserInput,
  createUserSchema,
  idParamSchema,
  type UpdateUserInput,
  updateUserSchema,
} from "../schemas/index.js"

export class UserController {
  private userRepository = new UserRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const users = await this.userRepository.findAll()
    const sanitized = users.map(({ passwordHash: _ph, ...u }) => u)
    reply.send(sanitized)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const user = await this.userRepository.findById(id)
    if (!user) return reply.status(404).send({ statusCode: 404, error: "Not Found", message: "User not found." })
    const { passwordHash: _ph, ...sanitized } = user
    reply.send(sanitized)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateUserInput = createUserSchema.parse(request.body)
    const user = await this.userRepository.create(data)
    const { passwordHash: _ph, ...sanitized } = user
    reply.status(201).send(sanitized)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateUserInput = updateUserSchema.parse(request.body)
    const user = await this.userRepository.update(id, data)
    const { passwordHash: _ph, ...sanitized } = user
    reply.send(sanitized)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.userRepository.delete(id)
    reply.status(204).send()
  }
}

export const userController = new UserController()
