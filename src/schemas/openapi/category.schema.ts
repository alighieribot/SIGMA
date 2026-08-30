import { errorResponses, idParam } from "./shared.js"

export const categoryResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    name: { type: "string" },
    description: { type: "string" },
    isActive: { type: "boolean" },
  },
}

export const categoryBody = {
  type: "object",
  required: ["name", "description"],
  properties: {
    name: { type: "string", minLength: 1 },
    description: { type: "string", minLength: 1 },
    isActive: { type: "boolean" },
  },
}

export const categoryBodyPatch = {
  type: "object",
  properties: {
    name: { type: "string", minLength: 1 },
    description: { type: "string", minLength: 1 },
    isActive: { type: "boolean" },
  },
}

export const categorySchemas = {
  getAll: {
    tags: ["Categories"],
    summary: "List all categories",
    response: { 200: { type: "array", items: categoryResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Categories"],
    summary: "Get category by ID",
    params: idParam,
    response: { 200: categoryResponse, ...errorResponses },
  },
  create: {
    tags: ["Categories"],
    summary: "Create a category",
    body: categoryBody,
    response: { 201: categoryResponse, ...errorResponses },
  },
  update: {
    tags: ["Categories"],
    summary: "Update a category",
    params: idParam,
    body: categoryBodyPatch,
    response: { 200: categoryResponse, ...errorResponses },
  },
  remove: {
    tags: ["Categories"],
    summary: "Delete a category",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
