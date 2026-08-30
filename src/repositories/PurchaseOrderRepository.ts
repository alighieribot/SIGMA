import type { PurchaseOrder } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class PurchaseOrderRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<PurchaseOrder[]> {
    return prisma.purchaseOrder.findMany({
      ...options,
      include: { supplier: true, targetWarehouse: true, items: true },
    })
  }

  async findById(id: string): Promise<PurchaseOrder | null> {
    return prisma.purchaseOrder.findUnique({
      where: { id },
      include: { supplier: true, targetWarehouse: true, items: true },
    })
  }

  async create(data: any): Promise<PurchaseOrder> {
    return prisma.purchaseOrder.create({ data })
  }

  async update(id: string, data: any): Promise<PurchaseOrder> {
    return prisma.purchaseOrder.update({ where: { id }, data })
  }

  async delete(id: string): Promise<PurchaseOrder> {
    return prisma.$transaction(async (tx) => {
      await tx.purchaseOrderItem.deleteMany({ where: { purchaseOrderId: id } })
      return tx.purchaseOrder.delete({ where: { id } })
    })
  }
}
