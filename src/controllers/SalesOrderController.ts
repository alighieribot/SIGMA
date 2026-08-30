import type { FastifyReply, FastifyRequest } from "fastify"
import { SalesOrderRepository } from "../repositories/SalesOrderRepository.js"
import {
  type CreateSalesOrderInput,
  createSalesOrderSchema,
  idParamSchema,
  type UpdateSalesOrderInput,
  updateSalesOrderSchema,
} from "../schemas/index.js"

export class SalesOrderController {
  private salesOrderRepository = new SalesOrderRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.salesOrderRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.salesOrderRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Sales order not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateSalesOrderInput = createSalesOrderSchema.parse(request.body)
    const json = await this.salesOrderRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateSalesOrderInput = updateSalesOrderSchema.parse(request.body)
    const json = await this.salesOrderRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.salesOrderRepository.delete(id)
    reply.status(204).send()
  }
}

export const salesOrderController = new SalesOrderController()
