import type { FastifyReply, FastifyRequest } from "fastify"
import { SalesOrderItemRepository } from "../repositories/SalesOrderItemRepository.js"
import {
  type CreateSalesOrderItemInput,
  createSalesOrderItemSchema,
  idParamSchema,
  type UpdateSalesOrderItemInput,
  updateSalesOrderItemSchema,
} from "../schemas/index.js"

export class SalesOrderItemController {
  private salesOrderItemRepository = new SalesOrderItemRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.salesOrderItemRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.salesOrderItemRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Sales order item not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateSalesOrderItemInput = createSalesOrderItemSchema.parse(request.body)
    const json = await this.salesOrderItemRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateSalesOrderItemInput = updateSalesOrderItemSchema.parse(request.body)
    const json = await this.salesOrderItemRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.salesOrderItemRepository.delete(id)
    reply.status(204).send()
  }
}

export const salesOrderItemController = new SalesOrderItemController()
