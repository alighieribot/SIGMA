import type { FastifyInstance } from "fastify"
import { brandController } from "../controllers/BrandController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { brandSchemas } from "../schemas/openapi/brand.schema.js"

async function brandRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: brandSchemas.getAll, preHandler: requirePermission("INVENTORY_READ") },
    brandController.get,
  )
  fastify.get(
    "/:id",
    { schema: brandSchemas.getOne, preHandler: requirePermission("INVENTORY_READ") },
    brandController.getParamId,
  )
  fastify.post(
    "/",
    { schema: brandSchemas.create, preHandler: requirePermission("INVENTORY_WRITE") },
    brandController.post,
  )
  fastify.put(
    "/:id",
    { schema: brandSchemas.update, preHandler: requirePermission("INVENTORY_WRITE") },
    brandController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: brandSchemas.remove, preHandler: requirePermission("INVENTORY_WRITE") },
    brandController.deleteParamId,
  )
}

export default brandRoutes
