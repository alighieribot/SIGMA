import { addressProperties, errorResponses, idParam } from "./shared.js"

export const customerResponse = {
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

export const customerBody = {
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

export const customerBodyPatch = {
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

export const customerSchemas = {
  getAll: {
    tags: ["Customers"],
    summary: "List all customers",
    response: { 200: { type: "array", items: customerResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Customers"],
    summary: "Get customer by ID",
    params: idParam,
    response: { 200: customerResponse, ...errorResponses },
  },
  create: {
    tags: ["Customers"],
    summary: "Create a customer",
    body: customerBody,
    response: { 201: customerResponse, ...errorResponses },
  },
  update: {
    tags: ["Customers"],
    summary: "Update a customer",
    params: idParam,
    body: customerBodyPatch,
    response: { 200: customerResponse, ...errorResponses },
  },
  remove: {
    tags: ["Customers"],
    summary: "Delete a customer",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
