import type { Supplier } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class SupplierRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<Supplier[]> {
    return prisma.supplier.findMany(options)
  }

  async findById(id: string): Promise<Supplier | null> {
    return prisma.supplier.findUnique({ where: { id } })
  }

  async create(data: any): Promise<Supplier> {
    return prisma.supplier.create({ data })
  }

  async update(id: string, data: any): Promise<Supplier> {
    return prisma.supplier.update({ where: { id }, data })
  }

  async delete(id: string): Promise<Supplier> {
    return prisma.supplier.delete({ where: { id } })
  }
}
