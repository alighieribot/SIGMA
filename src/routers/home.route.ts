import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify"

async function homeRoutes(fastify: FastifyInstance) {
  fastify.get(
    "/",
    {
      schema: {
        tags: ["Home"],
        summary: "Home page",
        response: {
          200: {
            type: "object",
            properties: {
              message: { type: "string" },
              version: { type: "string" },
            },
          },
        },
      },
    },
    async (_request: FastifyRequest, reply: FastifyReply) => {
      reply.send({ message: "SIGMA", version: "1.0.0" })
    },
  )
}

export default homeRoutes
