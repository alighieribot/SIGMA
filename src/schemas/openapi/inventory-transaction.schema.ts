import { errorResponses, idParam } from "./shared.js"

const transactionTypeEnum = ["PURCHASE_RECEIPT", "SALES_DISPATCH", "MANUAL_ADJUSTMENT", "INTERNAL_TRANSFER"]

export const inventoryTransactionResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    type: { type: "string", enum: transactionTypeEnum },
    quantityMoved: { type: "integer" },
    referenceId: { type: "string", nullable: true },
    date: { type: "string", format: "date-time" },
    notes: { type: "string" },
    skuId: { type: "string", format: "uuid" },
    warehouseId: { type: "string", format: "uuid" },
    userId: { type: "string", format: "uuid" },
    sku: {
      type: "object",
      properties: {
        id: { type: "string", format: "uuid" },
        skuCode: { type: "string" },
      },
    },
    warehouse: {
      type: "object",
      properties: {
        id: { type: "string", format: "uuid" },
        name: { type: "string" },
      },
    },
    user: {
      type: "object",
      properties: {
        id: { type: "string", format: "uuid" },
        username: { type: "string" },
      },
    },
  },
}

export const inventoryTransactionBody = {
  type: "object",
  required: ["type", "quantityMoved", "notes", "skuId", "warehouseId", "userId"],
  properties: {
    type: { type: "string", enum: transactionTypeEnum },
    quantityMoved: { type: "integer", exclusiveMinimum: 0 },
    referenceId: { type: "string", nullable: true },
    notes: { type: "string", minLength: 1 },
    skuId: { type: "string", format: "uuid" },
    warehouseId: { type: "string", format: "uuid" },
    userId: { type: "string", format: "uuid" },
  },
}

export const inventoryTransactionBodyPatch = {
  type: "object",
  properties: {
    notes: { type: "string" },
    referenceId: { type: "string", nullable: true },
  },
}

export const inventoryTransactionSchemas = {
  getAll: {
    tags: ["Inventory Transactions"],
    summary: "List all inventory transactions",
    response: { 200: { type: "array", items: inventoryTransactionResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Inventory Transactions"],
    summary: "Get inventory transaction by ID",
    params: idParam,
    response: { 200: inventoryTransactionResponse, ...errorResponses },
  },
  create: {
    tags: ["Inventory Transactions"],
    summary: "Create an inventory transaction",
    body: inventoryTransactionBody,
    response: { 201: inventoryTransactionResponse, ...errorResponses },
  },
  update: {
    tags: ["Inventory Transactions"],
    summary: "Update an inventory transaction",
    params: idParam,
    body: inventoryTransactionBodyPatch,
    response: { 200: inventoryTransactionResponse, ...errorResponses },
  },
  remove: {
    tags: ["Inventory Transactions"],
    summary: "Delete an inventory transaction",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
