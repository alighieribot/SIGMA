import { errorResponses, idParam } from "./shared.js"

export const brandResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    name: { type: "string" },
    isActive: { type: "boolean" },
  },
}

export const brandBody = {
  type: "object",
  required: ["name"],
  properties: {
    name: { type: "string", minLength: 1 },
    isActive: { type: "boolean" },
  },
}

export const brandBodyPatch = {
  type: "object",
  properties: {
    name: { type: "string", minLength: 1 },
    isActive: { type: "boolean" },
  },
}

export const brandSchemas = {
  getAll: {
    tags: ["Brands"],
    summary: "List all brands",
    response: { 200: { type: "array", items: brandResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Brands"],
    summary: "Get brand by ID",
    params: idParam,
    response: { 200: brandResponse, ...errorResponses },
  },
  create: {
    tags: ["Brands"],
    summary: "Create a brand",
    body: brandBody,
    response: { 201: brandResponse, ...errorResponses },
  },
  update: {
    tags: ["Brands"],
    summary: "Update a brand",
    params: idParam,
    body: brandBodyPatch,
    response: { 200: brandResponse, ...errorResponses },
  },
  remove: {
    tags: ["Brands"],
    summary: "Delete a brand",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
