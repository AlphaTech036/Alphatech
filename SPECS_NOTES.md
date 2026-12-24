# Specifications & configuration

No database change is needed. Specs use the Product.specs field you already have.

## Files in this zip (copy into your project, overwrite matching paths)
- lib/specs.ts                              helper (reads old and new spec formats)
- components/admin/SpecsEditor.tsx          the editor with quick-add buttons
- components/store/ProductSpecs.tsx         the customer-facing table
- app/admin/products/[id]/edit/page.tsx     edit page, now with the specs editor
- app/api/products/[id]/route.ts            saves specs (delete check unchanged)

## Show specs on the product page (one small edit, file not in this zip)
Open app/product/[slug]/page.tsx and:
1. Add at the top:   import ProductSpecs from "@/components/store/ProductSpecs";
2. Put this under the product description:   <ProductSpecs specs={product.specs} />

## New-product form (file not in this zip)
Until you add the editor there, create the product as usual, then press Edit and fill in the specs.
To add it to app/admin/products/new/page.tsx:
1. import SpecsEditor from "@/components/admin/SpecsEditor";
   import { rowsToSpecs, type SpecRow } from "@/lib/specs";
2. const [specRows, setSpecRows] = useState<SpecRow[]>([]);
3. Inside the form:  <SpecsEditor rows={specRows} onChange={setSpecRows} />
4. In the submit body add:  specs: rowsToSpecs(specRows)
5. Make sure the POST handler in app/api/products/route.ts saves  specs: body.specs
