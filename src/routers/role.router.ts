import type { FastifyInstance } from "fastify"
import { roleController } from "../controllers/RoleController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { roleSchemas } from "../schemas/openapi/role.schema.js"

async function roleRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get("/", { schema: roleSchemas.getAll, preHandler: requirePermission("ROLES_READ") }, roleController.get)
  fastify.get(
    "/:id",
    { schema: roleSchemas.getOne, preHandler: requirePermission("ROLES_READ") },
    roleController.getParamId,
  )
  fastify.post("/", { schema: roleSchemas.create, preHandler: requirePermission("ROLES_WRITE") }, roleController.post)
  fastify.put(
    "/:id",
    { schema: roleSchemas.update, preHandler: requirePermission("ROLES_WRITE") },
    roleController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: roleSchemas.remove, preHandler: requirePermission("ROLES_WRITE") },
    roleController.deleteParamId,
  )
}

export default roleRoutes
