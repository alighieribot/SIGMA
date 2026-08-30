import type { FastifyInstance } from "fastify"
import { salesOrderItemController } from "../controllers/SalesOrderItemController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { salesOrderItemSchemas } from "../schemas/openapi/sales-order-item.schema.js"

async function salesOrderItemRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: salesOrderItemSchemas.getAll, preHandler: requirePermission("SALES_READ") },
    salesOrderItemController.get,
  )
  fastify.get(
    "/:id",
    { schema: salesOrderItemSchemas.getOne, preHandler: requirePermission("SALES_READ") },
    salesOrderItemController.getParamId,
  )
  fastify.post(
    "/",
    { schema: salesOrderItemSchemas.create, preHandler: requirePermission("SALES_WRITE") },
    salesOrderItemController.post,
  )
  fastify.put(
    "/:id",
    { schema: salesOrderItemSchemas.update, preHandler: requirePermission("SALES_WRITE") },
    salesOrderItemController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: salesOrderItemSchemas.remove, preHandler: requirePermission("SALES_WRITE") },
    salesOrderItemController.deleteParamId,
  )
}

export default salesOrderItemRoutes
