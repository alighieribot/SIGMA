import { errorResponses, idParam } from "./shared.js"

export const skuResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    skuCode: { type: "string" },
    price: { type: "number" },
    isActive: { type: "boolean" },
    attributes: { type: "object" },
    dimensionsWeightKg: { type: "number" },
    dimensionsWidthCm: { type: "number" },
    dimensionsHeightCm: { type: "number" },
    dimensionsDepthCm: { type: "number" },
    productId: { type: "string", format: "uuid" },
    product: {
      type: "object",
      properties: {
        id: { type: "string", format: "uuid" },
        name: { type: "string" },
        description: { type: "string" },
        isActive: { type: "boolean" },
      },
    },
  },
}

export const skuBody = {
  type: "object",
  required: [
    "skuCode",
    "price",
    "dimensionsWeightKg",
    "dimensionsWidthCm",
    "dimensionsHeightCm",
    "dimensionsDepthCm",
    "productId",
  ],
  properties: {
    skuCode: { type: "string", minLength: 1 },
    price: { type: "number", exclusiveMinimum: 0 },
    attributes: { type: "object", default: {} },
    isActive: { type: "boolean" },
    dimensionsWeightKg: { type: "number", minimum: 0 },
    dimensionsWidthCm: { type: "number", minimum: 0 },
    dimensionsHeightCm: { type: "number", minimum: 0 },
    dimensionsDepthCm: { type: "number", minimum: 0 },
    productId: { type: "string", format: "uuid" },
  },
}

export const skuBodyPatch = {
  type: "object",
  properties: {
    skuCode: { type: "string", minLength: 1 },
    price: { type: "number", exclusiveMinimum: 0 },
    attributes: { type: "object" },
    isActive: { type: "boolean" },
    dimensionsWeightKg: { type: "number", minimum: 0 },
    dimensionsWidthCm: { type: "number", minimum: 0 },
    dimensionsHeightCm: { type: "number", minimum: 0 },
    dimensionsDepthCm: { type: "number", minimum: 0 },
    productId: { type: "string", format: "uuid" },
  },
}

export const skuItemSchemas = {
  getAll: {
    tags: ["SKU Items"],
    summary: "List all SKU items",
    response: { 200: { type: "array", items: skuResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["SKU Items"],
    summary: "Get SKU item by ID",
    params: idParam,
    response: { 200: skuResponse, ...errorResponses },
  },
  create: {
    tags: ["SKU Items"],
    summary: "Create a SKU item",
    body: skuBody,
    response: { 201: skuResponse, ...errorResponses },
  },
  update: {
    tags: ["SKU Items"],
    summary: "Update a SKU item",
    params: idParam,
    body: skuBodyPatch,
    response: { 200: skuResponse, ...errorResponses },
  },
  remove: {
    tags: ["SKU Items"],
    summary: "Delete a SKU item",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
