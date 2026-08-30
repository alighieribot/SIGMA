import type { FastifyReply, FastifyRequest } from "fastify"
import { CategoryRepository } from "../repositories/CategoryRepository.js"
import {
  type CreateCategoryInput,
  createCategorySchema,
  idParamSchema,
  type UpdateCategoryInput,
  updateCategorySchema,
} from "../schemas/index.js"

export class CategoryController {
  private categoryRepository = new CategoryRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.categoryRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.categoryRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Category not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateCategoryInput = createCategorySchema.parse(request.body)
    const json = await this.categoryRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateCategoryInput = updateCategorySchema.parse(request.body)
    const json = await this.categoryRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.categoryRepository.delete(id)
    reply.status(204).send()
  }
}

export const categoryController = new CategoryController()
