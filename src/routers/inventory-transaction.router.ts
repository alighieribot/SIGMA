import type { FastifyInstance } from "fastify"
import { inventoryTransactionController } from "../controllers/InventoryTransactionController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { inventoryTransactionSchemas } from "../schemas/openapi/inventory-transaction.schema.js"

async function inventoryTransactionRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: inventoryTransactionSchemas.getAll, preHandler: requirePermission("INVENTORY_READ") },
    inventoryTransactionController.get,
  )
  fastify.get(
    "/:id",
    { schema: inventoryTransactionSchemas.getOne, preHandler: requirePermission("INVENTORY_READ") },
    inventoryTransactionController.getParamId,
  )
  fastify.post(
    "/",
    { schema: inventoryTransactionSchemas.create, preHandler: requirePermission("INVENTORY_WRITE") },
    inventoryTransactionController.post,
  )
  fastify.put(
    "/:id",
    { schema: inventoryTransactionSchemas.update, preHandler: requirePermission("INVENTORY_WRITE") },
    inventoryTransactionController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: inventoryTransactionSchemas.remove, preHandler: requirePermission("INVENTORY_WRITE") },
    inventoryTransactionController.deleteParamId,
  )
}

export default inventoryTransactionRoutes
