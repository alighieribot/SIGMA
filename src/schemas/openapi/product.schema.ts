import { errorResponses, idParam } from "./shared.js"

export const productResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    name: { type: "string" },
    description: { type: "string" },
    categoryId: { type: "string", format: "uuid" },
    brandId: { type: "string", format: "uuid" },
    isActive: { type: "boolean" },
  },
}

export const productBody = {
  type: "object",
  required: ["name", "description", "categoryId", "brandId"],
  properties: {
    name: { type: "string", minLength: 1 },
    description: { type: "string", minLength: 1 },
    categoryId: { type: "string", format: "uuid" },
    brandId: { type: "string", format: "uuid" },
    isActive: { type: "boolean" },
  },
}

export const productBodyPatch = {
  type: "object",
  properties: {
    name: { type: "string", minLength: 1 },
    description: { type: "string", minLength: 1 },
    categoryId: { type: "string", format: "uuid" },
    brandId: { type: "string", format: "uuid" },
    isActive: { type: "boolean" },
  },
}

export const productSchemas = {
  getAll: {
    tags: ["Products"],
    summary: "List all products",
    response: { 200: { type: "array", items: productResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Products"],
    summary: "Get product by ID",
    params: idParam,
    response: { 200: productResponse, ...errorResponses },
  },
  create: {
    tags: ["Products"],
    summary: "Create a product",
    body: productBody,
    response: { 201: productResponse, ...errorResponses },
  },
  update: {
    tags: ["Products"],
    summary: "Update a product",
    params: idParam,
    body: productBodyPatch,
    response: { 200: productResponse, ...errorResponses },
  },
  remove: {
    tags: ["Products"],
    summary: "Delete a product",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
