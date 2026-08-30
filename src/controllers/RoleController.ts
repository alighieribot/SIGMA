import type { FastifyReply, FastifyRequest } from "fastify"
import { RoleRepository } from "../repositories/RoleRepository.js"
import {
  type CreateRoleInput,
  createRoleSchema,
  idParamSchema,
  type UpdateRoleInput,
  updateRoleSchema,
} from "../schemas/index.js"

export class RoleController {
  private roleRepository = new RoleRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.roleRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.roleRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Role not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateRoleInput = createRoleSchema.parse(request.body)
    const json = await this.roleRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateRoleInput = updateRoleSchema.parse(request.body)
    const json = await this.roleRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.roleRepository.delete(id)
    reply.status(204).send()
  }
}

export const roleController = new RoleController()
