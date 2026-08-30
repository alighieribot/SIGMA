import type { FastifyReply, FastifyRequest } from "fastify"
import { StockBalanceRepository } from "../repositories/StockBalanceRepository.js"
import {
  type CreateStockBalanceInput,
  compositeKeyParamSchema,
  createStockBalanceSchema,
  type UpdateStockBalanceInput,
  updateStockBalanceSchema,
} from "../schemas/index.js"

export class StockBalanceController {
  private stockBalanceRepository = new StockBalanceRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.stockBalanceRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { skuId, warehouseId } = compositeKeyParamSchema.parse(request.params)
    const json = await this.stockBalanceRepository.findById(skuId, warehouseId)
    if (!json) return reply.status(404).send({ message: "Stock balance not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateStockBalanceInput = createStockBalanceSchema.parse(request.body)
    const json = await this.stockBalanceRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { skuId, warehouseId } = compositeKeyParamSchema.parse(request.params)
    const data: UpdateStockBalanceInput = updateStockBalanceSchema.parse(request.body)
    const json = await this.stockBalanceRepository.update(skuId, warehouseId, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { skuId, warehouseId } = compositeKeyParamSchema.parse(request.params)
    await this.stockBalanceRepository.delete(skuId, warehouseId)
    reply.status(204).send()
  }
}

export const stockBalanceController = new StockBalanceController()
