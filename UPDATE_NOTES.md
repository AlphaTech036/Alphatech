# Update: admin fix + Thank You page + FAQ page

1. Add the FAQ model from PRISMA_SCHEMA_ADD_FAQ.md to prisma/schema.prisma, then run:
   npx prisma migrate dev --name add_faq
2. Copy every file from this zip into your project (overwrite matching paths).
3. Then:
   git add . && git commit -m "Admin products fix, thank-you page, FAQ page" && git push origin main2

What changed
- Admin products: table on desktop, stacked cards on phone; Edit and Delete work (delete shows real errors).
- Admin sidebar: hamburger menu on mobile, new FAQ link.
- Thank You page: edit text in Admin > Site Settings > Thank You Page.
- FAQ: public page at /faq; manage questions in Admin > FAQ; header text in Site Settings > FAQ Page Header.
- Add a link to /faq in your footer's Support column if it is not there already.
