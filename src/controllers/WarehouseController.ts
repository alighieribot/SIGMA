import type { FastifyReply, FastifyRequest } from "fastify"
import { WarehouseRepository } from "../repositories/WarehouseRepository.js"
import {
  type CreateWarehouseInput,
  createWarehouseSchema,
  idParamSchema,
  type UpdateWarehouseInput,
  updateWarehouseSchema,
} from "../schemas/index.js"

export class WarehouseController {
  private warehouseRepository = new WarehouseRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.warehouseRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.warehouseRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Warehouse not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateWarehouseInput = createWarehouseSchema.parse(request.body)
    const json = await this.warehouseRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateWarehouseInput = updateWarehouseSchema.parse(request.body)
    const json = await this.warehouseRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.warehouseRepository.delete(id)
    reply.status(204).send()
  }
}

export const warehouseController = new WarehouseController()
