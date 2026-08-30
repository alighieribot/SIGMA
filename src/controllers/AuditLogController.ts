import type { FastifyReply, FastifyRequest } from "fastify"
import { AuditLogRepository } from "../repositories/AuditLogRepository.js"
import { type CreateAuditLogInput, createAuditLogSchema, idParamSchema } from "../schemas/index.js"

export class AuditLogController {
  private auditLogRepository = new AuditLogRepository()

  get = async (_request: FastifyRequest, reply: FastifyReply) => {
    const json = await this.auditLogRepository.findAll()
    reply.send(json)
  }

  getParamId = async (request: FastifyRequest<any>, reply: FastifyReply) => {
    const { id } = idParamSchema.parse(request.params)
    const json = await this.auditLogRepository.findById(id)
    if (!json) return reply.status(404).send({ message: "Audit log not found" })
    reply.send(json)
  }

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const data: CreateAuditLogInput = createAuditLogSchema.parse(request.body)
    const json = await this.auditLogRepository.create(data)
    reply.status(201).send(json)
  }
}

export const auditLogController = new AuditLogController()
