import { compositeKeyParam, errorResponses } from "./shared.js"

export const stockBalanceResponse = {
  type: "object",
  properties: {
    skuId: { type: "string", format: "uuid" },
    warehouseId: { type: "string", format: "uuid" },
    availableQuantity: { type: "integer" },
    reservedQuantity: { type: "integer" },
    minQuantity: { type: "integer" },
    sku: {
      type: "object",
      properties: {
        id: { type: "string", format: "uuid" },
        skuCode: { type: "string" },
        price: { type: "number" },
      },
    },
    warehouse: {
      type: "object",
      properties: {
        id: { type: "string", format: "uuid" },
        name: { type: "string" },
      },
    },
  },
}

export const stockBalanceBody = {
  type: "object",
  required: ["availableQuantity", "skuId", "warehouseId"],
  properties: {
    availableQuantity: { type: "integer", minimum: 0 },
    reservedQuantity: { type: "integer", minimum: 0, default: 0 },
    minQuantity: { type: "integer", minimum: 0, default: 0 },
    skuId: { type: "string", format: "uuid" },
    warehouseId: { type: "string", format: "uuid" },
  },
}

export const stockBalanceBodyPatch = {
  type: "object",
  properties: {
    availableQuantity: { type: "integer", minimum: 0 },
    reservedQuantity: { type: "integer", minimum: 0 },
    minQuantity: { type: "integer", minimum: 0 },
  },
}

export const stockBalanceSchemas = {
  getAll: {
    tags: ["Stock Balances"],
    summary: "List all stock balances",
    response: { 200: { type: "array", items: stockBalanceResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Stock Balances"],
    summary: "Get stock balance by SKU and warehouse",
    params: compositeKeyParam,
    response: { 200: stockBalanceResponse, ...errorResponses },
  },
  create: {
    tags: ["Stock Balances"],
    summary: "Create a stock balance entry",
    body: stockBalanceBody,
    response: { 201: stockBalanceResponse, ...errorResponses },
  },
  update: {
    tags: ["Stock Balances"],
    summary: "Update a stock balance entry",
    params: compositeKeyParam,
    body: stockBalanceBodyPatch,
    response: { 200: stockBalanceResponse, ...errorResponses },
  },
  remove: {
    tags: ["Stock Balances"],
    summary: "Delete a stock balance entry",
    params: compositeKeyParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
