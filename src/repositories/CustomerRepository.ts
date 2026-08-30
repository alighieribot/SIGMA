import type { Customer } from "@prisma/client"
import { prisma } from "../lib/prisma.js"

export class CustomerRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<Customer[]> {
    return prisma.customer.findMany(options)
  }

  async findById(id: string): Promise<Customer | null> {
    return prisma.customer.findUnique({ where: { id } })
  }

  async create(data: any): Promise<Customer> {
    return prisma.customer.create({ data })
  }

  async update(id: string, data: any): Promise<Customer> {
    return prisma.customer.update({ where: { id }, data })
  }

  async delete(id: string): Promise<Customer> {
    return prisma.customer.delete({ where: { id } })
  }
}
