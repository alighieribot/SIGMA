import type { FastifyInstance } from "fastify"
import { customerController } from "../controllers/CustomerController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { customerSchemas } from "../schemas/openapi/customer.schema.js"

async function customerRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: customerSchemas.getAll, preHandler: requirePermission("SALES_READ") },
    customerController.get,
  )
  fastify.get(
    "/:id",
    { schema: customerSchemas.getOne, preHandler: requirePermission("SALES_READ") },
    customerController.getParamId,
  )
  fastify.post(
    "/",
    { schema: customerSchemas.create, preHandler: requirePermission("SALES_WRITE") },
    customerController.post,
  )
  fastify.put(
    "/:id",
    { schema: customerSchemas.update, preHandler: requirePermission("SALES_WRITE") },
    customerController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: customerSchemas.remove, preHandler: requirePermission("SALES_WRITE") },
    customerController.deleteParamId,
  )
}

export default customerRoutes
