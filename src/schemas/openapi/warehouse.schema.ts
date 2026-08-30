import { addressProperties, errorResponses, idParam } from "./shared.js"

export const warehouseResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    name: { type: "string" },
    isActive: { type: "boolean" },
    ...addressProperties,
  },
}

export const warehouseBody = {
  type: "object",
  required: [
    "name",
    "addressStreet",
    "addressNumber",
    "addressNeighborhood",
    "addressCity",
    "addressState",
    "addressZipCode",
  ],
  properties: {
    name: { type: "string", minLength: 1 },
    isActive: { type: "boolean" },
    ...addressProperties,
  },
}

export const warehouseBodyPatch = {
  type: "object",
  properties: {
    name: { type: "string", minLength: 1 },
    isActive: { type: "boolean" },
    ...addressProperties,
  },
}

export const warehouseSchemas = {
  getAll: {
    tags: ["Warehouses"],
    summary: "List all warehouses",
    response: { 200: { type: "array", items: warehouseResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Warehouses"],
    summary: "Get warehouse by ID",
    params: idParam,
    response: { 200: warehouseResponse, ...errorResponses },
  },
  create: {
    tags: ["Warehouses"],
    summary: "Create a warehouse",
    body: warehouseBody,
    response: { 201: warehouseResponse, ...errorResponses },
  },
  update: {
    tags: ["Warehouses"],
    summary: "Update a warehouse",
    params: idParam,
    body: warehouseBodyPatch,
    response: { 200: warehouseResponse, ...errorResponses },
  },
  remove: {
    tags: ["Warehouses"],
    summary: "Delete a warehouse",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
