import type { Brand } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class BrandRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<Brand[]> {
    return prisma.brand.findMany(options)
  }

  async findById(id: string): Promise<Brand | null> {
    return prisma.brand.findUnique({ where: { id } })
  }

  async create(data: any): Promise<Brand> {
    return prisma.brand.create({ data })
  }

  async update(id: string, data: any): Promise<Brand> {
    return prisma.brand.update({ where: { id }, data })
  }

  async delete(id: string): Promise<Brand> {
    return prisma.brand.delete({ where: { id } })
  }
}
