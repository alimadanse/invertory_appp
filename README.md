# Café Production App

Next.js + Tailwind + shadcn-style UI with Google Sheets + n8n backend.

## Stack
- Next.js (App Router, TypeScript)
- Tailwind CSS
- Zustand, TanStack Query
- react-hook-form + zod
- Google Sheets (service account) for data + logging
- Optional n8n webhook for downstream automations

## Environment
Copy `.env.example` to `.env.local` and fill:
- `GOOGLE_SHEETS_SPREADSHEET_ID` – target sheet ID
- `GOOGLE_SERVICE_ACCOUNT_EMAIL` – service account email
- `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` – multiline key, keep `\n` escapes or real newlines
- `N8N_WEBHOOK_URL` – optional; POSTed full payload
- `UPDATE_INVENTORY` – `true` to subtract consumed stock in Inventory tab

Service account setup:
1. Create a service account (Google Cloud → IAM & Admin → Service Accounts).
2. Generate a JSON key; copy email + private key into env vars.
3. Share the Google Sheet with the service account email (Editor).
4. Ensure the sheet has tabs: `MenuItems`, `Inventory`, `Recipes`, `ProductionLog`.

Expected headers:
- MenuItems: `id,name,category,image_url,unit,is_active`
- Inventory: `id,name,base_unit,current_stock,min_stock,is_active`
- Recipes: `product_id,material_id,material_name,amount_per_unit,unit,is_active`
- ProductionLog (append-only): `timestamp,batch_id,operator_name,product_ids,product_names,product_quantities,material_id,material_name,material_amount,material_unit,source`

## Running locally
```bash
npm install
npm run dev
```
Visit http://localhost:3000.

## API behavior
- `GET /api/menu-items` → `{ items: Product[] }`
- `GET /api/materials` → `{ materials: Material[] }`
- `GET /api/recipes?productId=...` → `{ recipes: RecipeRow[] }`
- `POST /api/production` → validates payload, appends one row per consumed material to `ProductionLog`, optionally updates Inventory, and POSTs payload to `N8N_WEBHOOK_URL` if set.

Logging approach: Each consumed material creates one `ProductionLog` row; product fields are duplicated across rows using comma-joined lists, and a `batch_id` groups rows from a single submission. This keeps logging simple and consistent with aggregated material consumption.
