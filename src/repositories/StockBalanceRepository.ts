import type { StockBalance } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class StockBalanceRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<StockBalance[]> {
    return prisma.stockBalance.findMany({
      ...options,
      include: { sku: true, warehouse: true },
    })
  }

  async findById(skuId: string, warehouseId: string): Promise<StockBalance | null> {
    return prisma.stockBalance.findUnique({
      where: { skuId_warehouseId: { skuId, warehouseId } },
      include: { sku: true, warehouse: true },
    })
  }

  async create(data: any): Promise<StockBalance> {
    return prisma.stockBalance.create({ data })
  }

  async update(skuId: string, warehouseId: string, data: Partial<StockBalance>): Promise<StockBalance> {
    return prisma.stockBalance.update({
      where: { skuId_warehouseId: { skuId, warehouseId } },
      data,
    })
  }

  async delete(skuId: string, warehouseId: string): Promise<StockBalance> {
    return prisma.stockBalance.delete({
      where: { skuId_warehouseId: { skuId, warehouseId } },
    })
  }
}
