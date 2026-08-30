import { z } from "zod"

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

// Sanitizes input, trims, and prevents basic HTML tags to block XSS
const safeString = z
  .string()
  .trim()
  .regex(/^[^<>]*$/, "Invalid characters detected (< and > are not allowed)")

export const TransactionTypeEnum = z.enum([
  "PURCHASE_RECEIPT",
  "SALES_DISPATCH",
  "MANUAL_ADJUSTMENT",
  "INTERNAL_TRANSFER",
])

export const SalesOrderStatusEnum = z.enum(["DRAFT", "CONFIRMED", "DISPATCHED", "DELIVERED", "CANCELED"])

export const PurchaseOrderStatusEnum = z.enum(["DRAFT", "ORDERED", "RECEIVED", "CANCELED"])

export const AuditActionEnum = z.enum(["CREATE", "UPDATE", "DELETE", "LOGIN", "LOGOUT", "STATUS_CHANGE"])

export const createRoleSchema = z.object({
  name: z.string().min(1, "required").max(100),
  permissions: z.array(z.string().max(50)).default([]),
})
export const updateRoleSchema = createRoleSchema.partial()
export type CreateRoleInput = z.infer<typeof createRoleSchema>
export type UpdateRoleInput = z.infer<typeof updateRoleSchema>

export const loginSchema = z.object({
  email: z.string().email("invalid email"),
  password: z.string().min(1, "required"),
})
export type LoginInput = z.infer<typeof loginSchema>

const PASSWORD_COMPLEXITY_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/

export const createUserSchema = z.object({
  username: z.string().min(1, "required").max(100),
  emailValue: z.string().email("invalid email").max(255),
  password: z
    .string()
    .min(8, "minimum 8 characters")
    .max(128)
    .regex(PASSWORD_COMPLEXITY_REGEX, "must contain uppercase, lowercase, digit, and special character (@$!%*?&)"),
  roleId: z.string().uuid("must be UUID"),
  isActive: z.boolean().optional(),
})
export const updateUserSchema = createUserSchema.partial()
export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>

export const createCategorySchema = z.object({
  name: safeString.min(1, "required").max(200),
  description: safeString.min(1, "required").max(1000),
  isActive: z.boolean().optional(),
})
export const updateCategorySchema = createCategorySchema.partial()
export type CreateCategoryInput = z.infer<typeof createCategorySchema>
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>

export const createBrandSchema = z.object({
  name: safeString.min(1, "required").max(200),
  isActive: z.boolean().optional(),
})
export const updateBrandSchema = createBrandSchema.partial()
export type CreateBrandInput = z.infer<typeof createBrandSchema>
export type UpdateBrandInput = z.infer<typeof updateBrandSchema>

export const createProductSchema = z.object({
  name: safeString.min(1, "required").max(300),
  description: safeString.min(1, "required").max(2000),
  categoryId: z.string().uuid("must be UUID"),
  brandId: z.string().uuid("must be UUID"),
  isActive: z.boolean().optional(),
})
export const updateProductSchema = createProductSchema.partial()
export type CreateProductInput = z.infer<typeof createProductSchema>
export type UpdateProductInput = z.infer<typeof updateProductSchema>

export const createSKUItemSchema = z.object({
  skuCode: z.string().min(1, "required").max(100),
  price: z.number().positive("must be positive"),
  attributes: z.record(z.string().max(100), z.unknown()).default({}),
  dimensionsWeightKg: z.number().nonnegative("must be >= 0"),
  dimensionsWidthCm: z.number().nonnegative("must be >= 0"),
  dimensionsHeightCm: z.number().nonnegative("must be >= 0"),
  dimensionsDepthCm: z.number().nonnegative("must be >= 0"),
  productId: z.string().uuid("must be UUID"),
  isActive: z.boolean().optional(),
})
export const updateSKUItemSchema = createSKUItemSchema.partial()
export type CreateSKUItemInput = z.infer<typeof createSKUItemSchema>
export type UpdateSKUItemInput = z.infer<typeof updateSKUItemSchema>

const addressFields = {
  addressStreet: safeString.min(1, "required").max(255),
  addressNumber: safeString.min(1, "required").max(20),
  addressNeighborhood: safeString.min(1, "required").max(100),
  addressCity: safeString.min(1, "required").max(100),
  addressState: z.enum(BRAZILIAN_STATES, {
    message: "Select a valid Brazilian state",
  }),
  addressZipCode: z
    .string()
    .trim()
    .regex(/^\d{5}-?\d{3}$/, "Invalid Zip Code format (XXXXX-XXX)"),
  addressComplement: safeString.max(255).nullish().or(z.literal("")),
}

const supplierBaseFields = {
  name: safeString.min(1, "required").max(300),
  emailValue: z.string().email("invalid email").max(255),
  isActive: z.boolean().optional(),
  ...addressFields,
}

export const createSupplierSchema = z.discriminatedUnion("documentType", [
  z.object({
    ...supplierBaseFields,
    documentType: z.literal("CPF"),
    documentValue: z.string().trim().length(11, "CPF must have 11 digits").regex(/^\d+$/, "Only digits allowed"),
  }),
  z.object({
    ...supplierBaseFields,
    documentType: z.literal("CNPJ"),
    documentValue: z.string().trim().length(14, "CNPJ must have 14 digits").regex(/^\d+$/, "Only digits allowed"),
  }),
])

export const updateSupplierSchema = z.union([
  z
    .object({
      ...supplierBaseFields,
      documentType: z.literal("CPF"),
      documentValue: z.string().trim().length(11, "CPF must have 11 digits").regex(/^\d+$/, "Only digits allowed"),
    })
    .partial(),
  z
    .object({
      ...supplierBaseFields,
      documentType: z.literal("CNPJ"),
      documentValue: z.string().trim().length(14, "CNPJ must have 14 digits").regex(/^\d+$/, "Only digits allowed"),
    })
    .partial(),
])

export type CreateSupplierInput = z.infer<typeof createSupplierSchema>
export type UpdateSupplierInput = z.infer<typeof updateSupplierSchema>

const customerBaseFields = {
  name: safeString.min(1, "required").max(300),
  emailValue: z.string().email("invalid email").max(255),
  isActive: z.boolean().optional(),
  ...addressFields,
}

export const createCustomerSchema = z.discriminatedUnion("documentType", [
  z.object({
    ...customerBaseFields,
    documentType: z.literal("CPF"),
    documentValue: z.string().trim().length(11, "CPF must have 11 digits").regex(/^\d+$/, "Only digits allowed"),
  }),
  z.object({
    ...customerBaseFields,
    documentType: z.literal("CNPJ"),
    documentValue: z.string().trim().length(14, "CNPJ must have 14 digits").regex(/^\d+$/, "Only digits allowed"),
  }),
])

export const updateCustomerSchema = z.union([
  z
    .object({
      ...customerBaseFields,
      documentType: z.literal("CPF"),
      documentValue: z.string().trim().length(11, "CPF must have 11 digits").regex(/^\d+$/, "Only digits allowed"),
    })
    .partial(),
  z
    .object({
      ...customerBaseFields,
      documentType: z.literal("CNPJ"),
      documentValue: z.string().trim().length(14, "CNPJ must have 14 digits").regex(/^\d+$/, "Only digits allowed"),
    })
    .partial(),
])

export type CreateCustomerInput = z.infer<typeof createCustomerSchema>
export type UpdateCustomerInput = z.infer<typeof updateCustomerSchema>

export const createWarehouseSchema = z.object({
  name: safeString.min(1, "required").max(300),
  isActive: z.boolean().optional(),
  ...addressFields,
})
export const updateWarehouseSchema = createWarehouseSchema.partial()
export type CreateWarehouseInput = z.infer<typeof createWarehouseSchema>
export type UpdateWarehouseInput = z.infer<typeof updateWarehouseSchema>

export const createStockBalanceSchema = z.object({
  availableQuantity: z.number().int().nonnegative("must be >= 0"),
  reservedQuantity: z.number().int().nonnegative().default(0),
  minQuantity: z.number().int().nonnegative().default(0),
  skuId: z.string().uuid("must be UUID"),
  warehouseId: z.string().uuid("must be UUID"),
})
export const updateStockBalanceSchema = z.object({
  availableQuantity: z.number().int().nonnegative().optional(),
  reservedQuantity: z.number().int().nonnegative().optional(),
  minQuantity: z.number().int().nonnegative().optional(),
})

export type CreateStockBalanceInput = z.infer<typeof createStockBalanceSchema>
export type UpdateStockBalanceInput = z.infer<typeof updateStockBalanceSchema>

export const createInventoryTransactionSchema = z.object({
  type: TransactionTypeEnum,
  quantityMoved: z.number().int().positive("must be > 0"),
  referenceId: z.string().max(100).nullish(),
  notes: z.string().min(1, "required").max(1000),
  skuId: z.string().uuid("must be UUID"),
  warehouseId: z.string().uuid("must be UUID"),
  userId: z.string().uuid("must be UUID"),
})
export const updateInventoryTransactionSchema = z.object({
  notes: z.string().max(1000).optional(),
  referenceId: z.string().max(100).nullish(),
})
export type CreateInventoryTransactionInput = z.infer<typeof createInventoryTransactionSchema>
export type UpdateInventoryTransactionInput = z.infer<typeof updateInventoryTransactionSchema>

export const createAuditLogSchema = z.object({
  action: AuditActionEnum,
  entityType: z.string().min(1),
  entityId: z.string().min(1),
  details: z.string().min(1),
  userId: z.string().uuid("must be UUID"),
})
export type CreateAuditLogInput = z.infer<typeof createAuditLogSchema>

export const createSalesOrderSchema = z.object({
  customerId: z.string().uuid("must be UUID"),
})
export const updateSalesOrderSchema = z.object({
  status: SalesOrderStatusEnum.optional(),
})
export type CreateSalesOrderInput = z.infer<typeof createSalesOrderSchema>
export type UpdateSalesOrderInput = z.infer<typeof updateSalesOrderSchema>

export const createSalesOrderItemSchema = z.object({
  quantity: z.number().int().positive("must be > 0"),
  unitPrice: z.number().positive("must be > 0"),
  salesOrderId: z.string().uuid("must be UUID"),
  skuId: z.string().uuid("must be UUID"),
})
export const updateSalesOrderItemSchema = z.object({
  quantity: z.number().int().positive().optional(),
  unitPrice: z.number().positive().optional(),
})
export type CreateSalesOrderItemInput = z.infer<typeof createSalesOrderItemSchema>
export type UpdateSalesOrderItemInput = z.infer<typeof updateSalesOrderItemSchema>

export const createPurchaseOrderSchema = z.object({
  supplierId: z.string().uuid("must be UUID"),
  targetWarehouseId: z.string().uuid("must be UUID"),
})
export const updatePurchaseOrderSchema = z.object({
  status: PurchaseOrderStatusEnum.optional(),
})
export type CreatePurchaseOrderInput = z.infer<typeof createPurchaseOrderSchema>
export type UpdatePurchaseOrderInput = z.infer<typeof updatePurchaseOrderSchema>

export const createPurchaseOrderItemSchema = z.object({
  quantity: z.number().int().positive("must be > 0"),
  unitCost: z.number().positive("must be > 0"),
  purchaseOrderId: z.string().uuid("must be UUID"),
  skuId: z.string().uuid("must be UUID"),
})
export const updatePurchaseOrderItemSchema = z.object({
  quantity: z.number().int().positive().optional(),
  unitCost: z.number().positive().optional(),
})
export type CreatePurchaseOrderItemInput = z.infer<typeof createPurchaseOrderItemSchema>
export type UpdatePurchaseOrderItemInput = z.infer<typeof updatePurchaseOrderItemSchema>

export const idParamSchema = z.object({
  id: z.string().uuid("must be UUID"),
})
export type IdParam = z.infer<typeof idParamSchema>

export const compositeKeyParamSchema = z.object({
  skuId: z.string().uuid("must be UUID"),
  warehouseId: z.string().uuid("must be UUID"),
})
export type CompositeKeyParam = z.infer<typeof compositeKeyParamSchema>
