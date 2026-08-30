import type { FastifyReply, FastifyRequest } from "fastify"
import { PurchaseOrderRepository } from "../repositories/PurchaseOrderRepository.js"
import {
  type CreatePurchaseOrderInput,
  createPurchaseOrderSchema,
  idParamSchema,
  type UpdatePurchaseOrderInput,
  updatePurchaseOrderSchema,
} from "../schemas/index.js"

export class PurchaseOrderController {
  private purchaseOrderRepository = new PurchaseOrderRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.purchaseOrderRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.purchaseOrderRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Purchase order not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreatePurchaseOrderInput = createPurchaseOrderSchema.parse(request.body)
    const json = await this.purchaseOrderRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdatePurchaseOrderInput = updatePurchaseOrderSchema.parse(request.body)
    const json = await this.purchaseOrderRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.purchaseOrderRepository.delete(id)
    reply.status(204).send()
  }
}

export const purchaseOrderController = new PurchaseOrderController()
