import type { FastifyReply, FastifyRequest } from "fastify"
import { BrandRepository } from "../repositories/BrandRepository.js"
import {
  type CreateBrandInput,
  createBrandSchema,
  idParamSchema,
  type UpdateBrandInput,
  updateBrandSchema,
} from "../schemas/index.js"

export class BrandController {
  private brandRepository = new BrandRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.brandRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.brandRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Brand not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateBrandInput = createBrandSchema.parse(request.body)
    const json = await this.brandRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateBrandInput = updateBrandSchema.parse(request.body)
    const json = await this.brandRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.brandRepository.delete(id)
    reply.status(204).send()
  }
}

export const brandController = new BrandController()
