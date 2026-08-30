import type { Warehouse } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class WarehouseRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<Warehouse[]> {
    return prisma.warehouse.findMany(options)
  }

  async findById(id: string): Promise<Warehouse | null> {
    return prisma.warehouse.findUnique({ where: { id } })
  }

  async create(data: any): Promise<Warehouse> {
    return prisma.warehouse.create({ data })
  }

  async update(id: string, data: any): Promise<Warehouse> {
    return prisma.warehouse.update({ where: { id }, data })
  }

  async delete(id: string): Promise<Warehouse> {
    return prisma.$transaction(async (tx) => {
      await tx.stockBalance.deleteMany({ where: { warehouseId: id } })
      return tx.warehouse.delete({ where: { id } })
    })
  }
}
