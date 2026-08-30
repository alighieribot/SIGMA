import Fastify from "fastify"
import { globalErrorHandler } from "./lib/errorHandler.js"
import { registerJwt } from "./lib/jwt.js"
import { registerMiddlewares } from "./lib/middlewares.js"
import { registerSwagger } from "./lib/swagger.js"
import auditLogRoutes from "./routers/audit-log.router.js"
import authRoutes from "./routers/auth.router.js"
import brandRoutes from "./routers/brand.router.js"
import categoryRoutes from "./routers/category.router.js"
import customerRoutes from "./routers/customer.router.js"
import homeRoutes from "./routers/home.route.js"
import inventoryTransactionRoutes from "./routers/inventory-transaction.router.js"
import productRoutes from "./routers/product.router.js"
import purchaseOrderRoutes from "./routers/purchase-order.router.js"
import purchaseOrderItemRoutes from "./routers/purchase-order-item.router.js"
import roleRoutes from "./routers/role.router.js"
import salesOrderRoutes from "./routers/sales-order.router.js"
import salesOrderItemRoutes from "./routers/sales-order-item.router.js"
import skuItemRoutes from "./routers/sku-item.router.js"
import stockBalanceRoutes from "./routers/stock-balance.router.js"
import supplierRoutes from "./routers/supplier.router.js"
import userRoutes from "./routers/user.router.js"
import warehouseRoutes from "./routers/warehouse.router.js"

const app = Fastify({ logger: true, bodyLimit: 1_048_576 })

await registerSwagger(app)
await registerMiddlewares(app)
await registerJwt(app)

app.setErrorHandler(globalErrorHandler)

app.register(homeRoutes)
app.register(authRoutes, { prefix: "/auth" })

app.register(roleRoutes, { prefix: "/roles" })
app.register(userRoutes, { prefix: "/users" })
app.register(categoryRoutes, { prefix: "/categories" })
app.register(brandRoutes, { prefix: "/brands" })
app.register(productRoutes, { prefix: "/products" })
app.register(skuItemRoutes, { prefix: "/sku-items" })
app.register(supplierRoutes, { prefix: "/suppliers" })
app.register(customerRoutes, { prefix: "/customers" })
app.register(warehouseRoutes, { prefix: "/warehouses" })
app.register(stockBalanceRoutes, { prefix: "/stock-balances" })
app.register(inventoryTransactionRoutes, { prefix: "/inventory-transactions" })
app.register(auditLogRoutes, { prefix: "/audit-logs" })
app.register(salesOrderRoutes, { prefix: "/sales-orders" })
app.register(salesOrderItemRoutes, { prefix: "/sales-order-items" })
app.register(purchaseOrderRoutes, { prefix: "/purchase-orders" })
app.register(purchaseOrderItemRoutes, { prefix: "/purchase-order-items" })

export default app
