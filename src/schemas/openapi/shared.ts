export const errorResponses = {
  400: {
    type: "object",
    properties: {
      statusCode: { type: "integer" },
      error: { type: "string" },
      message: { type: "string" },
      details: { type: "array", items: { type: "object" } },
    },
  },
  401: {
    type: "object",
    properties: {
      statusCode: { type: "integer" },
      error: { type: "string" },
      message: { type: "string" },
    },
  },
  404: {
    type: "object",
    properties: {
      statusCode: { type: "integer" },
      error: { type: "string" },
      message: { type: "string" },
    },
  },
  409: {
    type: "object",
    properties: {
      statusCode: { type: "integer" },
      error: { type: "string" },
      message: { type: "string" },
    },
  },
} as const

export const bearerSecurity = [{ bearerAuth: [] }] as const

export const idParam = {
  type: "object",
  required: ["id"],
  properties: {
    id: { type: "string", format: "uuid" },
  },
} as const

export const compositeKeyParam = {
  type: "object",
  required: ["skuId", "warehouseId"],
  properties: {
    skuId: { type: "string", format: "uuid" },
    warehouseId: { type: "string", format: "uuid" },
  },
} as const

export const BRAZILIAN_STATES = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
] as const

export const addressProperties = {
  addressStreet: { type: "string" },
  addressNumber: { type: "string" },
  addressNeighborhood: { type: "string" },
  addressCity: { type: "string" },
  addressState: { type: "string", enum: [...BRAZILIAN_STATES] },
  addressZipCode: { type: "string", pattern: "^\\d{5}-?\\d{3}$" },
  addressComplement: { type: "string", nullable: true },
} as const
