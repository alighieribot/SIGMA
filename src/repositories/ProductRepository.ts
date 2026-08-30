import type { Product } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class ProductRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<Product[]> {
    return prisma.product.findMany({
      ...options,
      include: { category: true, brand: true },
    })
  }

  async findById(id: string): Promise<Product | null> {
    return prisma.product.findUnique({
      where: { id },
      include: { category: true, brand: true },
    })
  }

  async create(data: any): Promise<Product> {
    return prisma.product.create({ data })
  }

  async update(id: string, data: any): Promise<Product> {
    return prisma.product.update({ where: { id }, data })
  }

  async delete(id: string): Promise<Product> {
    return prisma.product.delete({ where: { id } })
  }
}
