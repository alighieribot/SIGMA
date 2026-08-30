import type { SalesOrder } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class SalesOrderRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<SalesOrder[]> {
    return prisma.salesOrder.findMany({
      ...options,
      include: { customer: true, items: true },
    })
  }

  async findById(id: string): Promise<SalesOrder | null> {
    return prisma.salesOrder.findUnique({
      where: { id },
      include: { customer: true, items: true },
    })
  }

  async create(data: any): Promise<SalesOrder> {
    return prisma.salesOrder.create({ data })
  }

  async update(id: string, data: any): Promise<SalesOrder> {
    return prisma.salesOrder.update({ where: { id }, data })
  }

  async delete(id: string): Promise<SalesOrder> {
    return prisma.$transaction(async (tx) => {
      await tx.salesOrderItem.deleteMany({ where: { salesOrderId: id } })
      return tx.salesOrder.delete({ where: { id } })
    })
  }
}
