import type { FastifyInstance } from "fastify"
import { purchaseOrderItemController } from "../controllers/PurchaseOrderItemController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { purchaseOrderItemSchemas } from "../schemas/openapi/purchase-order-item.schema.js"

async function purchaseOrderItemRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: purchaseOrderItemSchemas.getAll, preHandler: requirePermission("PURCHASE_READ") },
    purchaseOrderItemController.get,
  )
  fastify.get(
    "/:id",
    { schema: purchaseOrderItemSchemas.getOne, preHandler: requirePermission("PURCHASE_READ") },
    purchaseOrderItemController.getParamId,
  )
  fastify.post(
    "/",
    { schema: purchaseOrderItemSchemas.create, preHandler: requirePermission("PURCHASE_WRITE") },
    purchaseOrderItemController.post,
  )
  fastify.put(
    "/:id",
    { schema: purchaseOrderItemSchemas.update, preHandler: requirePermission("PURCHASE_WRITE") },
    purchaseOrderItemController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: purchaseOrderItemSchemas.remove, preHandler: requirePermission("PURCHASE_WRITE") },
    purchaseOrderItemController.deleteParamId,
  )
}

export default purchaseOrderItemRoutes
