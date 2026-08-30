import type { FastifyInstance } from "fastify"
import { supplierController } from "../controllers/SupplierController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { supplierSchemas } from "../schemas/openapi/supplier.schema.js"

async function supplierRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: supplierSchemas.getAll, preHandler: requirePermission("PURCHASE_READ") },
    supplierController.get,
  )
  fastify.get(
    "/:id",
    { schema: supplierSchemas.getOne, preHandler: requirePermission("PURCHASE_READ") },
    supplierController.getParamId,
  )
  fastify.post(
    "/",
    { schema: supplierSchemas.create, preHandler: requirePermission("PURCHASE_WRITE") },
    supplierController.post,
  )
  fastify.put(
    "/:id",
    { schema: supplierSchemas.update, preHandler: requirePermission("PURCHASE_WRITE") },
    supplierController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: supplierSchemas.remove, preHandler: requirePermission("PURCHASE_WRITE") },
    supplierController.deleteParamId,
  )
}

export default supplierRoutes
