import type { FastifyInstance } from "fastify"
import { stockBalanceController } from "../controllers/StockBalanceController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { stockBalanceSchemas } from "../schemas/openapi/stock-balance.schema.js"

async function stockBalanceRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: stockBalanceSchemas.getAll, preHandler: requirePermission("INVENTORY_READ") },
    stockBalanceController.get,
  )
  fastify.get(
    "/:skuId/:warehouseId",
    { schema: stockBalanceSchemas.getOne, preHandler: requirePermission("INVENTORY_READ") },
    stockBalanceController.getParamId,
  )
  fastify.post(
    "/",
    { schema: stockBalanceSchemas.create, preHandler: requirePermission("INVENTORY_WRITE") },
    stockBalanceController.post,
  )
  fastify.put(
    "/:skuId/:warehouseId",
    { schema: stockBalanceSchemas.update, preHandler: requirePermission("INVENTORY_WRITE") },
    stockBalanceController.putParamId,
  )
  fastify.delete(
    "/:skuId/:warehouseId",
    { schema: stockBalanceSchemas.remove, preHandler: requirePermission("INVENTORY_WRITE") },
    stockBalanceController.deleteParamId,
  )
}

export default stockBalanceRoutes
