import type { FastifyReply, FastifyRequest } from "fastify"
import { CustomerRepository } from "../repositories/CustomerRepository.js"
import {
  type CreateCustomerInput,
  createCustomerSchema,
  idParamSchema,
  type UpdateCustomerInput,
  updateCustomerSchema,
} from "../schemas/index.js"

export class CustomerController {
  private customerRepository = new CustomerRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.customerRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.customerRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Customer not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateCustomerInput = createCustomerSchema.parse(request.body)
    const json = await this.customerRepository.create(data)
    reply.status(201).send(json)
  }

  putParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const data: UpdateCustomerInput = updateCustomerSchema.parse(request.body)
    const json = await this.customerRepository.update(id, data)
    reply.send(json)
  }

  deleteParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    await this.customerRepository.delete(id)
    reply.status(204).send()
  }
}

export const customerController = new CustomerController()
