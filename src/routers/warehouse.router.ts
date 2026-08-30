import type { FastifyInstance } from "fastify"
import { warehouseController } from "../controllers/WarehouseController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { warehouseSchemas } from "../schemas/openapi/warehouse.schema.js"

async function warehouseRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: warehouseSchemas.getAll, preHandler: requirePermission("INVENTORY_READ") },
    warehouseController.get,
  )
  fastify.get(
    "/:id",
    { schema: warehouseSchemas.getOne, preHandler: requirePermission("INVENTORY_READ") },
    warehouseController.getParamId,
  )
  fastify.post(
    "/",
    { schema: warehouseSchemas.create, preHandler: requirePermission("INVENTORY_WRITE") },
    warehouseController.post,
  )
  fastify.put(
    "/:id",
    { schema: warehouseSchemas.update, preHandler: requirePermission("INVENTORY_WRITE") },
    warehouseController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: warehouseSchemas.remove, preHandler: requirePermission("INVENTORY_WRITE") },
    warehouseController.deleteParamId,
  )
}

export default warehouseRoutes
