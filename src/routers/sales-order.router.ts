import type { FastifyInstance } from "fastify"
import { salesOrderController } from "../controllers/SalesOrderController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { salesOrderSchemas } from "../schemas/openapi/sales-order.schema.js"

async function salesOrderRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: salesOrderSchemas.getAll, preHandler: requirePermission("SALES_READ") },
    salesOrderController.get,
  )
  fastify.get(
    "/:id",
    { schema: salesOrderSchemas.getOne, preHandler: requirePermission("SALES_READ") },
    salesOrderController.getParamId,
  )
  fastify.post(
    "/",
    { schema: salesOrderSchemas.create, preHandler: requirePermission("SALES_WRITE") },
    salesOrderController.post,
  )
  fastify.put(
    "/:id",
    { schema: salesOrderSchemas.update, preHandler: requirePermission("SALES_WRITE") },
    salesOrderController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: salesOrderSchemas.remove, preHandler: requirePermission("SALES_WRITE") },
    salesOrderController.deleteParamId,
  )
}

export default salesOrderRoutes
