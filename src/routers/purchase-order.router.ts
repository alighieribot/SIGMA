import type { FastifyInstance } from "fastify"
import { purchaseOrderController } from "../controllers/PurchaseOrderController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { purchaseOrderSchemas } from "../schemas/openapi/purchase-order.schema.js"

async function purchaseOrderRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: purchaseOrderSchemas.getAll, preHandler: requirePermission("PURCHASE_READ") },
    purchaseOrderController.get,
  )
  fastify.get(
    "/:id",
    { schema: purchaseOrderSchemas.getOne, preHandler: requirePermission("PURCHASE_READ") },
    purchaseOrderController.getParamId,
  )
  fastify.post(
    "/",
    { schema: purchaseOrderSchemas.create, preHandler: requirePermission("PURCHASE_WRITE") },
    purchaseOrderController.post,
  )
  fastify.put(
    "/:id",
    { schema: purchaseOrderSchemas.update, preHandler: requirePermission("PURCHASE_WRITE") },
    purchaseOrderController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: purchaseOrderSchemas.remove, preHandler: requirePermission("PURCHASE_WRITE") },
    purchaseOrderController.deleteParamId,
  )
}

export default purchaseOrderRoutes
