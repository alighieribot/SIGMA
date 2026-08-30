import type { FastifyInstance } from "fastify"
import { userController } from "../controllers/UserController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { userSchemas } from "../schemas/openapi/user.schema.js"

async function userRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get("/", { schema: userSchemas.getAll, preHandler: requirePermission("USERS_READ") }, userController.get)
  fastify.get(
    "/:id",
    { schema: userSchemas.getOne, preHandler: requirePermission("USERS_READ") },
    userController.getParamId,
  )
  fastify.post("/", { schema: userSchemas.create, preHandler: requirePermission("USERS_WRITE") }, userController.post)
  fastify.put(
    "/:id",
    { schema: userSchemas.update, preHandler: requirePermission("USERS_WRITE") },
    userController.putParamId,
  )
  fastify.delete(
    "/:id",
    { schema: userSchemas.remove, preHandler: requirePermission("USERS_WRITE") },
    userController.deleteParamId,
  )
}

export default userRoutes
