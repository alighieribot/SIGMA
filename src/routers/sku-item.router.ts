import type { FastifyInstance } from "fastify"
import { skuItemController } from "../controllers/SKUItemController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { skuItemSchemas } from "../schemas/openapi/sku-item.schema.js"

async function skuItemRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: skuItemSchemas.getAll, preHandler: requirePermission("INVENTORY_READ") },
    skuItemController.get,
  )
  fastify.get(
    "/:id",
    { schema: skuItemSchemas.getOne, preHandler: requirePermission("INVENTORY_READ") },
    skuItemController.getParamId,
  )
  fastify.post(
    "/",
    { schema: skuItemSchemas.create, preHandler: requirePermission("INVENTORY_WRITE") },
    skuItemController.post,
  )
  fastify.put(
    "/:id",
    { schema: skuItemSchemas.update, preHandler: requirePermission("INVENTORY_WRITE") },
    skuItemController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: skuItemSchemas.remove, preHandler: requirePermission("INVENTORY_WRITE") },
    skuItemController.deleteParamId,
  )
}

export default skuItemRoutes
