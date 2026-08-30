import { errorResponses, idParam } from "./shared.js"

export const userResponse = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    username: { type: "string" },
    emailValue: { type: "string", format: "email" },
    isActive: { type: "boolean" },
    roleId: { type: "string", format: "uuid" },
    role: {
      type: "object",
      properties: {
        id: { type: "string", format: "uuid" },
        name: { type: "string" },
        permissions: { type: "array", items: { type: "string" } },
      },
    },
  },
}

export const userBody = {
  type: "object",
  required: ["username", "emailValue", "password", "roleId"],
  properties: {
    username: { type: "string", minLength: 1 },
    emailValue: { type: "string", format: "email" },
    password: { type: "string", minLength: 6 },
    roleId: { type: "string", format: "uuid" },
    isActive: { type: "boolean" },
  },
}

export const userBodyPatch = {
  type: "object",
  properties: {
    username: { type: "string", minLength: 1 },
    emailValue: { type: "string", format: "email" },
    password: { type: "string", minLength: 6 },
    roleId: { type: "string", format: "uuid" },
    isActive: { type: "boolean" },
  },
}

export const userSchemas = {
  getAll: {
    tags: ["Users"],
    summary: "List all users",
    response: { 200: { type: "array", items: userResponse }, ...errorResponses },
  },
  getOne: {
    tags: ["Users"],
    summary: "Get user by ID",
    params: idParam,
    response: { 200: userResponse, ...errorResponses },
  },
  create: {
    tags: ["Users"],
    summary: "Create a user",
    body: userBody,
    response: { 201: userResponse, ...errorResponses },
  },
  update: {
    tags: ["Users"],
    summary: "Update a user",
    params: idParam,
    body: userBodyPatch,
    response: { 200: userResponse, ...errorResponses },
  },
  remove: {
    tags: ["Users"],
    summary: "Delete a user",
    params: idParam,
    response: { 204: { type: "null" }, ...errorResponses },
  },
}
