import type { Category } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class CategoryRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<Category[]> {
    return prisma.category.findMany(options)
  }

  async findById(id: string): Promise<Category | null> {
    return prisma.category.findUnique({ where: { id } })
  }

  async create(data: any): Promise<Category> {
    return prisma.category.create({ data })
  }

  async update(id: string, data: any): Promise<Category> {
    return prisma.category.update({ where: { id }, data })
  }

  async delete(id: string): Promise<Category> {
    return prisma.category.delete({ where: { id } })
  }
}
