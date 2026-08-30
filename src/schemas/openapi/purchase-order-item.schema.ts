import { errorResponses, idParam } from "./shared.js"

export const purchaseOrderItemResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    quantity: { type: "integer" },
    unitCost: { type: "number" },
    purchaseOrderId: { type: "string", format: "uuid" },
    skuId: { type: "string", format: "uuid" },
  },
}

export const purchaseOrderItemBody = {
  type: "object",
  required: ["quantity", "unitCost", "purchaseOrderId", "skuId"],
  properties: {
    quantity: { type: "integer", exclusiveMinimum: 0 },
    unitCost: { type: "number", exclusiveMinimum: 0 },
    purchaseOrderId: { type: "string", format: "uuid" },
    skuId: { type: "string", format: "uuid" },
  },
}

export const purchaseOrderItemBodyPatch = {
  type: "object",
  properties: {
    quantity: { type: "integer", exclusiveMinimum: 0 },
    unitCost: { type: "number", exclusiveMinimum: 0 },
  },
}

export const purchaseOrderItemSchemas = {
  getAll: {
    tags: ["Purchase Order Items"],
    summary: "List all purchase order items",
    response: { 200: { type: "array", items: purchaseOrderItemResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Purchase Order Items"],
    summary: "Get purchase order item by ID",
    params: idParam,
    response: { 200: purchaseOrderItemResponse, ...errorResponses },
  },
  create: {
    tags: ["Purchase Order Items"],
    summary: "Create a purchase order item",
    body: purchaseOrderItemBody,
    response: { 201: purchaseOrderItemResponse, ...errorResponses },
  },
  update: {
    tags: ["Purchase Order Items"],
    summary: "Update a purchase order item",
    params: idParam,
    body: purchaseOrderItemBodyPatch,
    response: { 200: purchaseOrderItemResponse, ...errorResponses },
  },
  remove: {
    tags: ["Purchase Order Items"],
    summary: "Delete a purchase order item",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
