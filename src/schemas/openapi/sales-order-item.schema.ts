import { errorResponses, idParam } from "./shared.js"

export const salesOrderItemResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    quantity: { type: "integer" },
    unitPrice: { type: "number" },
    salesOrderId: { type: "string", format: "uuid" },
    skuId: { type: "string", format: "uuid" },
  },
}

export const salesOrderItemBody = {
  type: "object",
  required: ["quantity", "unitPrice", "salesOrderId", "skuId"],
  properties: {
    quantity: { type: "integer", exclusiveMinimum: 0 },
    unitPrice: { type: "number", exclusiveMinimum: 0 },
    salesOrderId: { type: "string", format: "uuid" },
    skuId: { type: "string", format: "uuid" },
  },
}

export const salesOrderItemBodyPatch = {
  type: "object",
  properties: {
    quantity: { type: "integer", exclusiveMinimum: 0 },
    unitPrice: { type: "number", exclusiveMinimum: 0 },
  },
}

export const salesOrderItemSchemas = {
  getAll: {
    tags: ["Sales Order Items"],
    summary: "List all sales order items",
    response: { 200: { type: "array", items: salesOrderItemResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Sales Order Items"],
    summary: "Get sales order item by ID",
    params: idParam,
    response: { 200: salesOrderItemResponse, ...errorResponses },
  },
  create: {
    tags: ["Sales Order Items"],
    summary: "Create a sales order item",
    body: salesOrderItemBody,
    response: { 201: salesOrderItemResponse, ...errorResponses },
  },
  update: {
    tags: ["Sales Order Items"],
    summary: "Update a sales order item",
    params: idParam,
    body: salesOrderItemBodyPatch,
    response: { 200: salesOrderItemResponse, ...errorResponses },
  },
  remove: {
    tags: ["Sales Order Items"],
    summary: "Delete a sales order item",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
