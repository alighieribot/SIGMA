import type { SalesOrderItem } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class SalesOrderItemRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<SalesOrderItem[]> {
    return prisma.salesOrderItem.findMany({
      ...options,
      include: { sku: true, salesOrder: true },
    })
  }

  async findById(id: string): Promise<SalesOrderItem | null> {
    return prisma.salesOrderItem.findUnique({
      where: { id },
      include: { sku: true, salesOrder: true },
    })
  }

  async create(data: any): Promise<SalesOrderItem> {
    return prisma.salesOrderItem.create({ data })
  }

  async update(id: string, data: any): Promise<SalesOrderItem> {
    return prisma.salesOrderItem.update({ where: { id }, data })
  }

  async delete(id: string): Promise<SalesOrderItem> {
    return prisma.salesOrderItem.delete({ where: { id } })
  }
}
