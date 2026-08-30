import type { User } from "@prisma/client"
import argon2 from "argon2"
import { prisma } from "../lib/prisma.js"

const DUMMY_HASH = "$argon2id$v=19$m=65536,t=3,p=4$dummysaltdummysalt$dummyhashvaluedummyhashvaluedummy"

export class UserRepository {
  async findAll(options?: { take?: number; skip?: number; orderBy?: any }): Promise<User[]> {
    return prisma.user.findMany({
      ...options,
      include: { role: true },
    })
  }

  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id }, include: { role: true } })
  }

  async findByEmail(email: string): Promise<(User & { role: { permissions: string[] } }) | null> {
    return prisma.user.findUnique({
      where: { emailValue: email },
      include: { role: { select: { id: true, name: true, permissions: true } } },
    })
  }

  async create(data: any): Promise<User> {
    const passwordHash = await argon2.hash(data.password)
    return prisma.user.create({
      data: {
        username: data.username,
        emailValue: data.emailValue,
        passwordHash,
        roleId: data.roleId,
        isActive: data.isActive ?? true,
      },
    })
  }

  async update(
    id: string,
    data: { username?: string; emailValue?: string; password?: string; roleId?: string; isActive?: boolean },
  ): Promise<User> {
    const updateData: Record<string, unknown> = { ...data }
    if (data.password) {
      updateData.passwordHash = await argon2.hash(data.password)
      delete updateData.password
    }
    return prisma.user.update({ where: { id }, data: updateData })
  }

  async delete(id: string): Promise<User> {
    return prisma.user.delete({ where: { id } })
  }

  async verifyPassword(plainPassword: string, hash: string): Promise<boolean> {
    return argon2.verify(hash, plainPassword)
  }

  async verifyPasswordTimingSafe(plainPassword: string, hash: string | null): Promise<boolean> {
    if (!hash) {
      await argon2.verify(DUMMY_HASH, plainPassword).catch(() => false)
      return false
    }
    return argon2.verify(hash, plainPassword)
  }
}
