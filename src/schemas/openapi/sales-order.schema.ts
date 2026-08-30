import { customerResponse } from "./customer.schema.js"
import { errorResponses, idParam } from "./shared.js"

const salesOrderStatusEnum = ["DRAFT", "CONFIRMED", "DISPATCHED", "DELIVERED", "CANCELED"]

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

export const salesOrderResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    date: { type: "string", format: "date-time" },
    status: { type: "string", enum: salesOrderStatusEnum },
    customerId: { type: "string", format: "uuid" },
    customer: { ...customerResponse, nullable: true },
    items: {
      type: "array",
      items: salesOrderItemResponse,
    },
  },
}

export const salesOrderBody = {
  type: "object",
  required: ["customerId"],
  properties: {
    customerId: { type: "string", format: "uuid" },
  },
}

export const salesOrderBodyPatch = {
  type: "object",
  properties: {
    status: { type: "string", enum: salesOrderStatusEnum },
  },
}

export const salesOrderSchemas = {
  getAll: {
    tags: ["Sales Orders"],
    summary: "List all sales orders",
    response: { 200: { type: "array", items: salesOrderResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Sales Orders"],
    summary: "Get sales order by ID",
    params: idParam,
    response: { 200: salesOrderResponse, ...errorResponses },
  },
  create: {
    tags: ["Sales Orders"],
    summary: "Create a sales order",
    body: salesOrderBody,
    response: { 201: salesOrderResponse, ...errorResponses },
  },
  update: {
    tags: ["Sales Orders"],
    summary: "Update sales order status",
    params: idParam,
    body: salesOrderBodyPatch,
    response: { 200: salesOrderResponse, ...errorResponses },
  },
  remove: {
    tags: ["Sales Orders"],
    summary: "Delete a sales order",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
