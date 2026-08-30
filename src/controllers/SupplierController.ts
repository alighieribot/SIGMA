import type { FastifyReply, FastifyRequest } from "fastify"
import { SupplierRepository } from "../repositories/SupplierRepository.js"
import {
  type CreateSupplierInput,
  createSupplierSchema,
  idParamSchema,
  type UpdateSupplierInput,
  updateSupplierSchema,
} from "../schemas/index.js"

export class SupplierController {
  private supplierRepository = new SupplierRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.supplierRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.supplierRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Supplier not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateSupplierInput = createSupplierSchema.parse(request.body)
    const json = await this.supplierRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateSupplierInput = updateSupplierSchema.parse(request.body)
    const json = await this.supplierRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.supplierRepository.delete(id)
    reply.status(204).send()
  }
}

export const supplierController = new SupplierController()
