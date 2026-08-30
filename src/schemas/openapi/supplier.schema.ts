import { addressProperties, errorResponses, idParam } from "./shared.js"

export const supplierResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    name: { type: "string" },
    documentValue: { type: "string" },
    documentType: { type: "string", enum: ["CPF", "CNPJ"] },
    emailValue: { type: "string", format: "email" },
    isActive: { type: "boolean" },
    ...addressProperties,
  },
}

export const supplierBody = {
  type: "object",
  required: [
    "name",
    "documentValue",
    "documentType",
    "emailValue",
    "addressStreet",
    "addressNumber",
    "addressNeighborhood",
    "addressCity",
    "addressState",
    "addressZipCode",
  ],
  properties: {
    name: { type: "string", minLength: 1 },
    documentValue: { type: "string", minLength: 11, maxLength: 14, pattern: "^\\d+$" },
    documentType: { type: "string", enum: ["CPF", "CNPJ"] },
    emailValue: { type: "string", format: "email" },
    isActive: { type: "boolean" },
    ...addressProperties,
  },
}

export const supplierBodyPatch = {
  type: "object",
  properties: {
    name: { type: "string", minLength: 1 },
    documentValue: { type: "string", minLength: 11, maxLength: 14, pattern: "^\\d+$" },
    documentType: { type: "string", enum: ["CPF", "CNPJ"] },
    emailValue: { type: "string", format: "email" },
    isActive: { type: "boolean" },
    ...addressProperties,
  },
}

export const supplierSchemas = {
  getAll: {
    tags: ["Suppliers"],
    summary: "List all suppliers",
    response: { 200: { type: "array", items: supplierResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Suppliers"],
    summary: "Get supplier by ID",
    params: idParam,
    response: { 200: supplierResponse, ...errorResponses },
  },
  create: {
    tags: ["Suppliers"],
    summary: "Create a supplier",
    body: supplierBody,
    response: { 201: supplierResponse, ...errorResponses },
  },
  update: {
    tags: ["Suppliers"],
    summary: "Update a supplier",
    params: idParam,
    body: supplierBodyPatch,
    response: { 200: supplierResponse, ...errorResponses },
  },
  remove: {
    tags: ["Suppliers"],
    summary: "Delete a supplier",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
