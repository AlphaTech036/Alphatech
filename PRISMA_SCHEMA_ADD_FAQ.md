// Add this model to prisma/schema.prisma (e.g. below BlogPost):

model FAQ {
  id        String   @id @default(cuid())
  question  String
  answer    String
  order     Int      @default(0)
  published Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// Then run:   npx prisma migrate dev --name add_faq
