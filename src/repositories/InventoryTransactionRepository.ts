import type { InventoryTransaction, TransactionType } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

function stockDelta(type: TransactionType, quantity: number): number {
  if (type === "SALES_DISPATCH") return -quantity
  return quantity
}

export class InventoryTransactionRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<InventoryTransaction[]> {
    return prisma.inventoryTransaction.findMany({
      ...options,
      include: { sku: true, warehouse: true, user: true },
    })
  }

  async findById(id: string): Promise<InventoryTransaction | null> {
    return prisma.inventoryTransaction.findUnique({
      where: { id },
      include: { sku: true, warehouse: true, user: true },
    })
  }

  async create(data: any): Promise<InventoryTransaction> {
    const delta = stockDelta(data.type, data.quantityMoved)

    return prisma.$transaction(async (tx) => {
      const transaction = await tx.inventoryTransaction.create({ data })

      await tx.stockBalance.upsert({
        where: { skuId_warehouseId: { skuId: data.skuId, warehouseId: data.warehouseId } },
        create: {
          skuId: data.skuId,
          warehouseId: data.warehouseId,
          availableQuantity: Math.max(0, delta),
          reservedQuantity: 0,
          minQuantity: 0,
        },
        update: {
          availableQuantity: { increment: delta },
        },
      })

      return transaction
    })
  }

  async update(id: string, data: any): Promise<InventoryTransaction> {
    return prisma.inventoryTransaction.update({ where: { id }, data })
  }

  async delete(id: string): Promise<InventoryTransaction> {
    return prisma.inventoryTransaction.delete({ where: { id } })
  }
}
