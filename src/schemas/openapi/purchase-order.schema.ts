import { errorResponses, idParam } from "./shared.js"
import { supplierResponse } from "./supplier.schema.js"
import { warehouseResponse } from "./warehouse.schema.js"

const purchaseOrderStatusEnum = ["DRAFT", "ORDERED", "RECEIVED", "CANCELED"]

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

export const purchaseOrderResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    date: { type: "string", format: "date-time" },
    status: { type: "string", enum: purchaseOrderStatusEnum },
    supplierId: { type: "string", format: "uuid" },
    supplier: { ...supplierResponse, nullable: true },
    targetWarehouseId: { type: "string", format: "uuid" },
    targetWarehouse: { ...warehouseResponse, nullable: true },
    items: {
      type: "array",
      items: purchaseOrderItemResponse,
    },
  },
}

export const purchaseOrderBody = {
  type: "object",
  required: ["supplierId", "targetWarehouseId"],
  properties: {
    supplierId: { type: "string", format: "uuid" },
    targetWarehouseId: { type: "string", format: "uuid" },
  },
}

export const purchaseOrderBodyPatch = {
  type: "object",
  properties: {
    status: { type: "string", enum: purchaseOrderStatusEnum },
  },
}

export const purchaseOrderSchemas = {
  getAll: {
    tags: ["Purchase Orders"],
    summary: "List all purchase orders",
    response: { 200: { type: "array", items: purchaseOrderResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Purchase Orders"],
    summary: "Get purchase order by ID",
    params: idParam,
    response: { 200: purchaseOrderResponse, ...errorResponses },
  },
  create: {
    tags: ["Purchase Orders"],
    summary: "Create a purchase order",
    body: purchaseOrderBody,
    response: { 201: purchaseOrderResponse, ...errorResponses },
  },
  update: {
    tags: ["Purchase Orders"],
    summary: "Update purchase order status",
    params: idParam,
    body: purchaseOrderBodyPatch,
    response: { 200: purchaseOrderResponse, ...errorResponses },
  },
  remove: {
    tags: ["Purchase Orders"],
    summary: "Delete a purchase order",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
