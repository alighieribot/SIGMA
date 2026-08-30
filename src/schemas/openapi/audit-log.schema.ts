import { errorResponses, idParam } from "./shared.js"

const auditActionEnum = ["CREATE", "UPDATE", "DELETE", "LOGIN", "LOGOUT", "STATUS_CHANGE"]

export const auditLogResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    action: { type: "string", enum: auditActionEnum },
    entityType: { type: "string" },
    entityId: { type: "string" },
    timestamp: { type: "string", format: "date-time" },
    details: { type: "string" },
    userId: { type: "string", format: "uuid" },
    user: {
      type: "object",
      properties: {
        id: { type: "string", format: "uuid" },
        username: { type: "string" },
      },
    },
  },
}

export const auditLogBody = {
  type: "object",
  required: ["action", "entityType", "entityId", "details", "userId"],
  properties: {
    action: { type: "string", enum: auditActionEnum },
    entityType: { type: "string", minLength: 1 },
    entityId: { type: "string", minLength: 1 },
    details: { type: "string", minLength: 1 },
    userId: { type: "string", format: "uuid" },
  },
}

export const auditLogSchemas = {
  getAll: {
    tags: ["Audit Logs"],
    summary: "List all audit logs",
    response: { 200: { type: "array", items: auditLogResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Audit Logs"],
    summary: "Get audit log by ID",
    params: idParam,
    response: { 200: auditLogResponse, ...errorResponses },
  },
  create: {
    tags: ["Audit Logs"],
    summary: "Create an audit log entry",
    body: auditLogBody,
    response: { 201: auditLogResponse, ...errorResponses },
  },
}
