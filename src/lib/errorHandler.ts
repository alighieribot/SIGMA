import { Prisma } from "@prisma/client"
import type { FastifyError, FastifyReply, FastifyRequest } from "fastify"
import { ZodError } from "zod"

export function globalErrorHandler(error: FastifyError | Error, _request: FastifyRequest, reply: FastifyReply) {
  if ("code" in error && typeof (error as FastifyError).code === "string") {
    const code = (error as FastifyError).code ?? ""
    if (code.startsWith("FST_JWT")) {
      return reply.status(401).send({
        statusCode: 401,
        error: "Unauthorized",
        message: "Token de autenticação ausente, inválido ou expirado.",
      })
    }
  }

  if (error instanceof ZodError) {
    const issues = error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }))
    return reply.status(400).send({
      statusCode: 400,
      error: "Validation Error",
      message: "Invalid input.",
      details: issues,
    })
  }

  if ("cause" in error && error.cause instanceof ZodError) {
    const issues = error.cause.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }))
    return reply.status(400).send({
      statusCode: 400,
      error: "Validation Error",
      message: "Invalid input.",
      details: issues,
    })
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P2002": {
        const target = (error.meta?.target as string[])?.join(", ") ?? "field"
        return reply.status(409).send({
          statusCode: 409,
          error: "Conflict",
          message: `Duplicate value for: ${target}.`,
        })
      }
      case "P2025":
        return reply.status(404).send({
          statusCode: 404,
          error: "Not Found",
          message: "Record not found.",
        })
      case "P2003": {
        const field = (error.meta?.field_name as string) ?? "field"
        return reply.status(400).send({
          statusCode: 400,
          error: "Foreign Key Constraint",
          message: `Invalid reference: ${field}.`,
        })
      }
      default:
        return reply.status(400).send({
          statusCode: 400,
          error: "Database Error",
          message: `Database error: ${error.code}.`,
        })
    }
  }

  if (error instanceof Prisma.PrismaClientValidationError) {
    return reply.status(400).send({
      statusCode: 400,
      error: "Validation Error",
      message: "Invalid data for database operation.",
    })
  }

  const statusCode = "statusCode" in error ? ((error as FastifyError).statusCode ?? 500) : 500
  return reply.status(statusCode).send({
    statusCode,
    error: statusCode >= 500 ? "Internal Server Error" : "Error",
    message: statusCode >= 500 ? "Internal server error." : error.message,
  })
}
