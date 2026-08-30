import type { FastifyReply, FastifyRequest } from "fastify"
import { InventoryTransactionRepository } from "../repositories/InventoryTransactionRepository.js"
import {
  type CreateInventoryTransactionInput,
  createInventoryTransactionSchema,
  idParamSchema,
  type UpdateInventoryTransactionInput,
  updateInventoryTransactionSchema,
} from "../schemas/index.js"

export class InventoryTransactionController {
  private inventoryTransactionRepository = new InventoryTransactionRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.inventoryTransactionRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.inventoryTransactionRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Inventory transaction not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateInventoryTransactionInput = createInventoryTransactionSchema.parse(request.body)
    const json = await this.inventoryTransactionRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateInventoryTransactionInput = updateInventoryTransactionSchema.parse(request.body)
    const json = await this.inventoryTransactionRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (_request: FastifyRequest, reply: FastifyReply) => {
    reply
      .status(405)
      .send({ message: "Inventory transactions cannot be deleted. Create a corrective transaction instead." })
  }
}

export const inventoryTransactionController = new InventoryTransactionController()
