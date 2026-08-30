import argon2 from "argon2"
import { prisma } from "../src/lib/prisma.js"

async function main() {
  console.log("Seeding database...")

  const adminRole = await prisma.role.upsert({
    where: { id: "00000000-0000-0000-0000-000000000001" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000001",
      name: "Administrador",
      permissions: ["ALL"],
    },
  })

  await prisma.role.upsert({
    where: { id: "00000000-0000-0000-0000-000000000002" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000002",
      name: "Operador de Estoque",
      permissions: ["INVENTORY_READ", "INVENTORY_WRITE", "PURCHASE_READ", "SALES_READ"],
    },
  })

  const passwordHash = await argon2.hash("Admin@123456")
  await prisma.user.upsert({
    where: { emailValue: "admin@sigma.com" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000010",
      username: "Administrador",
      emailValue: "admin@sigma.com",
      passwordHash,
      isActive: true,
      roleId: adminRole.id,
    },
  })

  const category = await prisma.category.upsert({
    where: { id: "00000000-0000-0000-0000-000000000100" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000100",
      name: "Eletrônicos",
      description: "Componentes e placas eletrônicas",
      isActive: true,
    },
  })

  const brand = await prisma.brand.upsert({
    where: { id: "00000000-0000-0000-0000-000000000200" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000200",
      name: "Espressif",
      isActive: true,
    },
  })

  const warehouse = await prisma.warehouse.upsert({
    where: { id: "00000000-0000-0000-0000-000000000300" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000300",
      name: "CD Principal",
      isActive: true,
      addressStreet: "Av. BPS",
      addressNumber: "1303",
      addressNeighborhood: "Pinheirinho",
      addressCity: "Itajubá",
      addressState: "MG",
      addressZipCode: "37500-903",
    },
  })

  const product = await prisma.product.upsert({
    where: { id: "00000000-0000-0000-0000-000000000400" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000400",
      name: "ESP32-WROOM-32D",
      description: "Módulo Wi-Fi e BLE",
      isActive: true,
      categoryId: category.id,
      brandId: brand.id,
    },
  })

  const sku = await prisma.skuItem.upsert({
    where: { skuCode: "ESP32-WRM-32D" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000500",
      skuCode: "ESP32-WRM-32D",
      price: 38.9,
      isActive: true,
      attributes: { flash: "4MB", package: "SMD" },
      dimensionsWeightKg: 0.02,
      dimensionsWidthCm: 1.8,
      dimensionsHeightCm: 2.5,
      dimensionsDepthCm: 0.3,
      productId: product.id,
    },
  })

  await prisma.stockBalance.upsert({
    where: {
      skuId_warehouseId: {
        skuId: sku.id,
        warehouseId: warehouse.id,
      },
    },
    update: {},
    create: {
      skuId: sku.id,
      warehouseId: warehouse.id,
      availableQuantity: 100,
      reservedQuantity: 0,
      minQuantity: 10,
    },
  })

  console.log("Database seeded successfully.")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
