import type { FastifyInstance } from "fastify"
import { auditLogController } from "../controllers/AuditLogController.js"
import { verifyJWT } from "../lib/jwt.js"
import { requirePermission } from "../lib/rbac.js"
import { auditLogSchemas } from "../schemas/openapi/audit-log.schema.js"

async function auditLogRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", verifyJWT)

  fastify.get(
    "/",
    { schema: auditLogSchemas.getAll, preHandler: requirePermission("AUDIT_READ") },
    auditLogController.get,
  )
  fastify.get(
    "/:id",
    { schema: auditLogSchemas.getOne, preHandler: requirePermission("AUDIT_READ") },
    auditLogController.getParamId,
  )
  fastify.post(
    "/",
    { schema: auditLogSchemas.create, preHandler: requirePermission("AUDIT_WRITE") },
    auditLogController.post,
  )
}

export default auditLogRoutes
