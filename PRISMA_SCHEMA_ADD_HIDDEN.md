// In prisma/schema.prisma, find "model Product {" and add ONE line inside it:

  isHidden       Boolean  @default(false)

// Then run these in your terminal:
//
//   npx prisma migrate dev --name add_product_hidden
//
// Existing products stay visible (default is false).
