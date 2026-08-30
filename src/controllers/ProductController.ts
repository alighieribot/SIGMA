import type { FastifyReply, FastifyRequest } from "fastify"
import { ProductRepository } from "../repositories/ProductRepository.js"
import {
  type CreateProductInput,
  createProductSchema,
  idParamSchema,
  type UpdateProductInput,
  updateProductSchema,
} from "../schemas/index.js"

export class ProductController {
  private productRepository = new ProductRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.productRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.productRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Product not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateProductInput = createProductSchema.parse(request.body)
    const json = await this.productRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateProductInput = updateProductSchema.parse(request.body)
    const json = await this.productRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.productRepository.delete(id)
    reply.status(204).send()
  }
}

export const productController = new ProductController()
