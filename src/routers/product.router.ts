import type { FastifyInstance } from "fastify"
import { productController } from "../controllers/ProductController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { productSchemas } from "../schemas/openapi/product.schema.js"

async function productRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: productSchemas.getAll, preHandler: requirePermission("INVENTORY_READ") },
    productController.get,
  )
  fastify.get(
    "/:id",
    { schema: productSchemas.getOne, preHandler: requirePermission("INVENTORY_READ") },
    productController.getParamId,
  )
  fastify.post(
    "/",
    { schema: productSchemas.create, preHandler: requirePermission("INVENTORY_WRITE") },
    productController.post,
  )
  fastify.put(
    "/:id",
    { schema: productSchemas.update, preHandler: requirePermission("INVENTORY_WRITE") },
    productController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: productSchemas.remove, preHandler: requirePermission("INVENTORY_WRITE") },
    productController.deleteParamId,
  )
}

export default productRoutes
