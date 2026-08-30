import { errorResponses, idParam } from "./shared.js"

export const roleResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    name: { type: "string" },
    permissions: { type: "array", items: { type: "string" } },
  },
}

export const roleBody = {
  type: "object",
  required: ["name"],
  properties: {
    name: { type: "string", minLength: 1 },
    permissions: { type: "array", items: { type: "string" }, default: [] },
  },
}

export const roleBodyPatch = {
  type: "object",
  properties: {
    name: { type: "string", minLength: 1 },
    permissions: { type: "array", items: { type: "string" } },
  },
}

export const roleSchemas = {
  getAll: {
    tags: ["Roles"],
    summary: "List all roles",
    response: { 200: { type: "array", items: roleResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Roles"],
    summary: "Get role by ID",
    params: idParam,
    response: { 200: roleResponse, ...errorResponses },
  },
  create: {
    tags: ["Roles"],
    summary: "Create a role",
    body: roleBody,
    response: { 201: roleResponse, ...errorResponses },
  },
  update: {
    tags: ["Roles"],
    summary: "Update a role",
    params: idParam,
    body: roleBodyPatch,
    response: { 200: roleResponse, ...errorResponses },
  },
  remove: {
    tags: ["Roles"],
    summary: "Delete a role",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
