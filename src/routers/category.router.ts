import type { FastifyInstance } from "fastify"
import { categoryController } from "../controllers/CategoryController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { categorySchemas } from "../schemas/openapi/category.schema.js"

async function categoryRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: categorySchemas.getAll, preHandler: requirePermission("INVENTORY_READ") },
    categoryController.get,
  )
  fastify.get(
    "/:id",
    { schema: categorySchemas.getOne, preHandler: requirePermission("INVENTORY_READ") },
    categoryController.getParamId,
  )
  fastify.post(
    "/",
    { schema: categorySchemas.create, preHandler: requirePermission("INVENTORY_WRITE") },
    categoryController.post,
  )
  fastify.put(
    "/:id",
    { schema: categorySchemas.update, preHandler: requirePermission("INVENTORY_WRITE") },
    categoryController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: categorySchemas.remove, preHandler: requirePermission("INVENTORY_WRITE") },
    categoryController.deleteParamId,
  )
}

export default categoryRoutes
