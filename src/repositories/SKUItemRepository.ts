import type { SKUItem } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class SKUItemRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<SKUItem[]> {
    return prisma.sKUItem.findMany({
      ...options,
      include: { product: true },
    })
  }

  async findById(id: string): Promise<SKUItem | null> {
    return prisma.sKUItem.findUnique({
      where: { id },
      include: { product: true },
    })
  }

  async create(data: any): Promise<SKUItem> {
    return prisma.sKUItem.create({ data })
  }

  async update(id: string, data: any): Promise<SKUItem> {
    return prisma.sKUItem.update({ where: { id }, data })
  }

  async delete(id: string): Promise<SKUItem> {
    return prisma.$transaction(async (tx) => {
      await tx.stockBalance.deleteMany({ where: { skuId: id } })
      return tx.sKUItem.delete({ where: { id } })
    })
  }
}
