export const loginBody = {
  type: "object",
  required: ["email", "password"],
  properties: {
    email: { type: "string", format: "email" },
    password: { type: "string", minLength: 1 },
  },
} as const

export const tokenResponse = {
  type: "object",
  properties: {
    token: { type: "string" },
  },
} as const

export const meResponse = {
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
        permissions: {
          type: "array",
          items: { type: "string" },
        },
      },
      nullable: true,
    },
  },
} as const

const authErrorResponse = {
  type: "object",
  properties: {
    statusCode: { type: "integer" },
    error: { type: "string" },
    message: { type: "string" },
  },
} as const

export const authSchemas = {
  login: {
    tags: ["Auth"],
    summary: "Autenticar e obter token JWT",
    body: loginBody,
    response: {
      200: tokenResponse,
      401: authErrorResponse,
      403: authErrorResponse,
    },
  },
  me: {
    tags: ["Auth"],
    summary: "Retorna dados do usuário autenticado",
    security: [{ bearerAuth: [] }],
    response: {
      200: meResponse,
      401: authErrorResponse,
      404: authErrorResponse,
    },
  },
} as const
