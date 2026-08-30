import "@fastify/jwt"

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: {
      sub: string
      username: string
      email: string
      roleId: string
    }
    user: {
      sub: string
      username: string
      email: string
      roleId: string
    }
  }
}
