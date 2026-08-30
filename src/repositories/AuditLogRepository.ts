import type { AuditLog } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class AuditLogRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<AuditLog[]> {
    return prisma.auditLog.findMany({
      ...options,
      include: { user: true },
    })
  }

  async findById(id: string): Promise<AuditLog | null> {
    return prisma.auditLog.findUnique({
      where: { id },
      include: { user: true },
    })
  }

  async create(data: any): Promise<AuditLog> {
    return prisma.auditLog.create({ data })
  }

  async update(id: string, data: any): Promise<AuditLog> {
    return prisma.auditLog.update({ where: { id }, data })
  }

  async delete(id: string): Promise<AuditLog> {
    return prisma.auditLog.delete({ where: { id } })
  }
}
