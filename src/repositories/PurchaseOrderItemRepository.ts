import type { PurchaseOrderItem } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class PurchaseOrderItemRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<PurchaseOrderItem[]> {
    return prisma.purchaseOrderItem.findMany({
      ...options,
      include: { sku: true, purchaseOrder: true },
    })
  }

  async findById(id: string): Promise<PurchaseOrderItem | null> {
    return prisma.purchaseOrderItem.findUnique({
      where: { id },
      include: { sku: true, purchaseOrder: true },
    })
  }

  async create(data: any): Promise<PurchaseOrderItem> {
    return prisma.purchaseOrderItem.create({ data })
  }

  async update(id: string, data: any): Promise<PurchaseOrderItem> {
    return prisma.purchaseOrderItem.update({ where: { id }, data })
  }

  async delete(id: string): Promise<PurchaseOrderItem> {
    return prisma.purchaseOrderItem.delete({ where: { id } })
  }
}
