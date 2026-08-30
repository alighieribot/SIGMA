import type { Role } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class RoleRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<Role[]> {
    return prisma.role.findMany(options)
  }

  async findById(id: string): Promise<Role | null> {
    return prisma.role.findUnique({ where: { id } })
  }

  async create(data: any): Promise<Role> {
    return prisma.role.create({ data })
  }

  async update(id: string, data: any): Promise<Role> {
    return prisma.role.update({ where: { id }, data })
  }

  async delete(id: string): Promise<Role> {
    return prisma.role.delete({ where: { id } })
  }
}
