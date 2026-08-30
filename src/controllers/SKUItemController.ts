import type { FastifyReply, FastifyRequest } from "fastify"
import { SKUItemRepository } from "../repositories/SKUItemRepository.js"
import {
  type CreateSKUItemInput,
  createSKUItemSchema,
  idParamSchema,
  type UpdateSKUItemInput,
  updateSKUItemSchema,
} from "../schemas/index.js"

export class SKUItemController {
  private skuItemRepository = new SKUItemRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.skuItemRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.skuItemRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "SKU Item not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateSKUItemInput = createSKUItemSchema.parse(request.body)
    const json = await this.skuItemRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateSKUItemInput = updateSKUItemSchema.parse(request.body)
    const json = await this.skuItemRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.skuItemRepository.delete(id)
    reply.status(204).send()
  }
}

export const skuItemController = new SKUItemController()
