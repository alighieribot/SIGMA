import type { FastifyReply, FastifyRequest } from "fastify"
import { PurchaseOrderItemRepository } from "../repositories/PurchaseOrderItemRepository.js"
import {
  type CreatePurchaseOrderItemInput,
  createPurchaseOrderItemSchema,
  idParamSchema,
  type UpdatePurchaseOrderItemInput,
  updatePurchaseOrderItemSchema,
} from "../schemas/index.js"

export class PurchaseOrderItemController {
  private purchaseOrderItemRepository = new PurchaseOrderItemRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.purchaseOrderItemRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.purchaseOrderItemRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Purchase order item not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreatePurchaseOrderItemInput = createPurchaseOrderItemSchema.parse(request.body)
    const json = await this.purchaseOrderItemRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdatePurchaseOrderItemInput = updatePurchaseOrderItemSchema.parse(request.body)
    const json = await this.purchaseOrderItemRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.purchaseOrderItemRepository.delete(id)
    reply.status(204).send()
  }
}

export const purchaseOrderItemController = new PurchaseOrderItemController()
