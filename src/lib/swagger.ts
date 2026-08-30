import swagger from "@fastify/swagger"
import swaggerUi from "@fastify/swagger-ui"
import type { FastifyInstance } from "fastify"

export async function registerSwagger(app: FastifyInstance) {
  await app.register(swagger, {
    openapi: {
      info: {
        title: "SIGMA",
        description: "SIGMA ERP API",
        version: "1.0.0",
      },
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
          },
        },
      },
      security: [{ bearerAuth: [] }],
      tags: [
        { name: "Auth", description: "Autenticação JWT" },
        { name: "Home", description: "Home" },
        { name: "Roles", description: "Gerenciamento de papéis/permissões" },
        { name: "Users", description: "Gerenciamento de usuários" },
        { name: "Categories", description: "Categorias de produtos" },
        { name: "Brands", description: "Marcas de produtos" },
        { name: "Products", description: "Produtos" },
        { name: "SKU Items", description: "SKUs (unidades de estoque)" },
        { name: "Suppliers", description: "Fornecedores" },
        { name: "Customers", description: "Clientes" },
        { name: "Warehouses", description: "Armazéns/Depósitos" },
        { name: "Stock Balances", description: "Saldo de estoque por SKU/Armazém" },
        { name: "Inventory Transactions", description: "Transações de movimentação de inventário" },
        { name: "Audit Logs", description: "Logs de auditoria" },
        { name: "Sales Orders", description: "Pedidos de venda" },
        { name: "Sales Order Items", description: "Itens de pedidos de venda" },
        { name: "Purchase Orders", description: "Pedidos de compra" },
        { name: "Purchase Order Items", description: "Itens de pedidos de compra" },
      ],
    },
  })

  await app.register(swaggerUi, {
    routePrefix: "/docs",
    uiConfig: {
      docExpansion: "list",
      deepLinking: true,
      persistAuthorization: true,
    },
  })
}
