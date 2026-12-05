# Elsakr client updates

## 2026-12-05 — Mobile stock-size search

Open **البحث عن مخزون المقاسات للجوال** in the Operations stock section. Each
phone-sized card shows the item, size, warehouse, stock quantity, unit, and both
prices when available. Tap the item name to open its record. Size, warehouse,
and unit appear as plain text. Search by item or size, or select a size and warehouse.
Company, Item, and Selling Price List are under **فلاتر إضافية**. Available on
the development site. The production release is pending.

## 2026-11-21 — Stock Size Search filters and selling price dates

Saved copies of Stock Size Search honor supplied size and warehouse filters.
When replacing a general selling price, set the older record's **Valid Upto**
before the new price starts. Item Price rejects new overlapping periods for
the same item, selling list, and stock unit. Existing records can be corrected
in Item Price. The changes are local and await production release.

## 2026-11-16 — WhatsApp app installation

The previous deployment rolled back after the WhatsApp app installer could not
find its settings. The rollout now refreshes Frappe's site cache before each new
app installation. The normal release installed the WhatsApp app and completed
production migration. The live site responded and served the app's Sales Invoice
asset. [Deployment run](https://github.com/00JIMMY00/elsakr_app/actions/runs/43948152184)

## 2026-11-06 — Linked print footer

**Elsakr Sales Invoice** and **Elsakr Quotation** now end with
the Arab ERP logo, **بدعم من [Arab-ERP.com](https://arab-erp.com/ar)** with a bold
blue website link, and **[تواصل معنا عبر واتساب](https://wa.me/201097072200)**
centered beneath the attribution, without side lines. Click the logo/name to open
the Arabic website or the Arabic WhatsApp label to message 01097072200.
The repeated company name was removed from the bottom footer.
Refresh an open preview to load the change.

Both live formats were updated through the native API and verified by reading
them back and rendering unsaved synthetic previews. The shared app template/CSS
also includes the footer for future migrations. Headless Chrome previews loaded
the logo and showed the footer without overflow at A4 width. The public logo
file `/files/arab_erp_logo.png` must be retained with site files.
No workflow/image release was run.

## 2026-11-03 — Delivery warehouse correction completed

All **16 active correction Delivery Notes now use مخزن ال31 - S** on every item
row. Two affected originals were replaced by submitted native amendments; the
other fourteen already used the correct warehouse. Open the amendments for the
two corrected deliveries; cancelled originals remain in the audit history.
Original dates, invoice links, quantities, and rates were retained. Invoice
totals, payments, and outstanding balances were verified unchanged.

Stock/accounting entries and warehouse balance changes were verified. The old
warehouse's disabled setting was restored after native cancellation, and the
corrected item codes have no remaining negative warehouse balances. No warehouse
defaults or negative-stock preference were changed. This completed the correction
that was previously blocked by production tunnel availability.

## 2026-11-03 — Stock correction for invoices without Update Stock

Production now has linked Delivery Notes for all 16 submitted invoices found
with **Update Stock** unchecked. The user's selected original invoice dates and
times were retained. **All 16 deliveries were submitted at the initial verification** and their stock
movements and balanced accounting entries were verified. Three initially blocked
notes were submitted after the user enabled native **Allow Negative Stock**;
no correction drafts remain. The initial negative warehouse balances were
resolved by the subsequent warehouse correction described above. Three cancelled
invoices were excluded. Invoice totals, payments, and outstanding amounts were
verified unchanged.

For future sales, use either **Update Stock** on the Sales Invoice or a linked
submitted **Delivery Note** for the delivered quantities. A draft Delivery Note
does not post stock. Review existing linked deliveries before creating another.
This correction used native document APIs and required no application deployment.

## 2026-11-03 — Quotation and Sales Invoice printing

Refresh an open Quotation or Sales Invoice, save the document, and select
**Print**. Production now defaults to **Elsakr Quotation** or
**Elsakr Sales Invoice**, respectively. They can also be selected in the print
format menu. Keep **Letter Head** enabled to include the existing **elsakr logo**.

Both Arabic A4 layouts show the customer, date/reference, items, sizes when
present, quantities, prices, and totals. Discounts, taxes, rounding, contact
details, and terms appear when applicable. Quotations show the validity date;
invoices show applicable payments and the submitted invoice's remaining balance
in its account currency. Draft/cancelled labels and credit-note headings retain
native print permissions. Item headings repeat on additional pages.

The formats and native defaults were applied directly through the production
API. Live native rendering and an A4 invoice PDF were verified; no new production
image or workflow deployment was run. The supplied quotation link was an unsaved
form, so quotation verification used a synthetic unsaved preview without creating
a business record. Both formats are also installed on the second development
site; its logo depends on that site's Letter Head data.

For lasting edits, change `elsakr_app/templates/print_formats/sales_document.html`
and `sales_document.css`. Installation/migration runs
`elsakr_app.print_formats.setup_print_formats`, replacing the two managed formats
and reapplying their defaults. Other formats and the existing Letter Head/File
records are retained. Include this local source in the next normal release.

## Server Scripts

Server Scripts were enabled directly on production on 2026-10-29 using
`docker exec elsakr-backend-1 bench set-config -g server_script_enabled true`,
followed by `bench --site elsakr.arab-erp.com clear-cache` inside the backend.
The installed Frappe 15.124.0 checks the common Bench configuration for this flag.
The `sites` Docker volume preserves it across image updates; the Compose
configurator reapplies it on future deployments. Deleting/replacing that volume
requires restoring the site/configuration. This is a Bench-wide setting; keep this
deployment dedicated to Elsakr. System Managers can create scripts at
`/app/server-script`. Keep substantial business logic in the versioned app.

The live change required no image build or migration. Its repository commit uses
`[skip ci]` to avoid an unrelated release; the next normal image deployment
includes the updated configurator.

Elsakr uses the supplied tire artwork for its logo and browser favicon, with
`tire-loader.webp` providing startup and blocking-request animations. Its
existing animation spins the tire around its center. The supplied SVG and GIF
alternatives are included unchanged. The logo/favicon use a still
version of the same artwork; reduced-motion users see the still tire in loaders.
This is active on [the second development site](https://elsakr-dev2.arab-erp.com).
Reload open sessions to see it. Production deployment is pending. Normal
installation/migration reapplies Website/Navbar branding settings.


On 2026-10-25, production's missing **Operations Dashboard** Workspace was
restored from the same standard JSON now added to the local app source.
Authenticated Chrome verified both blocks and successful data loading at
`https://elsakr.arab-erp.com/app/operations-dashboard`. Reload Desk to refresh
the sidebar. Commit and push the source fix so future images include
`elsakr_app/elsakr_app/workspace/operations_dashboard/operations_dashboard.json`;
normal installation/migration then creates a missing Workspace automatically.
The existing setup hook manages its HTML blocks separately. This repair did
not deploy a new image; earlier pending-deployment notes reflect prior checks.

The production site is `elsakr.arab-erp.com`. Its stack runs in Docker on
`ssh hassan`; Cloudflare Tunnel points to `127.0.0.1:8000`.

1. Push a commit to `elsakr_app/main` to release the app and refresh all
   installed apps from the branches in `apps.yaml`.
2. Every commit builds a new image on GitHub with the latest commits from the
   branches in `apps.yaml`, publishes it to GHCR, and deploys it on the client
   server. This includes README-only commits when you want to refresh
   upstream apps. The `elsakr-deploy` self hosted runner must be online.
3. For another app, add its `name`, public GitHub `repo`, and `ref` to
   [apps.yaml](apps.yaml). Keep `elsakr_app` in the list. The next build fetches
   the latest commit of each `ref` and deployment installs missing apps.
   A push to an upstream app alone does not start this workflow: push to
   `elsakr_app/main` or run the workflow manually to take that update.
4. Check the GitHub Actions result and `https://elsakr.arab-erp.com`.
   A failed update restores the previous image and the database/file backup.
   The first install has no prior release to restore.
   Backups remain in the site's `private/deploy-backups/deploy-*` directory.

## One-time setup

On the client machine, run `bash deploy/bootstrap.sh` from this repository.
GitHub requires a one-hour runner registration token from **Settings → Actions
→ Runners → New self-hosted runner**. Write that token to
`/home/hassan/elsakr-runner/registration-token` (mode `660`, group `docker`),
then run `docker compose -f /home/hassan/elsakr/runner.compose.yaml up -d`.
The runner removes the token file after registration. The generated ERPNext
Administrator password is stored in `/home/hassan/elsakr/.env` on that machine.

No custom GitHub Actions secrets are needed. GitHub's built-in `GITHUB_TOKEN`
publishes and pulls the image. Since this repo is public,
review pull requests before running them: a self hosted runner with Docker
access can execute code on the client machine.

## Local development site

`elsakr-dev2.arab-erp.com` is a separate site in the local Bench at
`/home/xxx/bench1/my-bench`, with ERPNext and `elsakr_app` installed. It uses
the Bench web server on `http://localhost:8000`. Its public hostname is routed
through this machine's existing Cloudflare Tunnel to that service. The hostname
resolved in Cloudflare DNS and responded over HTTPS on 2026-10-23. Check
`https://elsakr-dev2.arab-erp.com/api/method/ping` when troubleshooting. The site's initial
Administrator password is stored locally in
`/home/xxx/.local/share/elsakr-dev2-admin-password` (mode `600`).

## Operations Workspace

For Item, Customer, Supplier, Sales Invoice, Material Request, Mode of Payment,
and Item Size, **New** opens the full form without an **Edit Full Form** step.
This is active on `elsakr-dev2.arab-erp.com`; reload Desk before trying it.
Production receives the change through the normal migration.

The public **Operations** Workspace at `/app/operations` opens directly with
quick actions for new sales invoices, purchase invoices, expenses, and stock
movements when the user has the matching read/create permissions. Six cards
organize all 31 shortcuts into sales/customers, purchases/suppliers,
stock movement, items/sizes, accounts/profit, and expenses. The introductory
banner, section headings, search box, category filters, and footer slogan have been removed.
Quick actions and card headings show concise labels without descriptive captions.
Loading/error messages use formal Arabic. Tree and report links retain their
native views and existing ERPNext permissions.
Under **المبيعات والعملاء**, select **عروض الأسعار** after Sales Invoice to open
the native Quotation list at `/app/quotation`. Applied on the second development
site and production on 2026-11-03; refresh Operations. The production change added
only this shortcut and its sales-card registration through the native API,
preserving existing shortcuts, including the saved stock-size report target. No
workflow/image deployment was run; include the updated Workspace JSON and
JavaScript source in the next release.
Under **الحسابات والأرباح**, select **قيد الدفع** to open the native **Payment Entry** list.
It is visible only when native Payment Entry permissions allow it.
Under **المصروفات**, select **تقرير قيود المصروفات** to open **Expense Entry Report**.
The link uses the same styling and report badge as other reports and is visible
only when native report permissions allow it. Applied on the second development
site; reload Desk. Production deployment is pending.
Tool and quick-action labels use 16 px text and card headings use 18 px.
Reduced card padding, smaller gaps, and trimmed native block spacing give the
labels more room. The layout adapts to phones and the selected Desk light/dark theme.

The Workspace is activated on `elsakr-dev2.arab-erp.com`. Refresh Desk and select
**Operations**, or open `https://elsakr-dev2.arab-erp.com/app/operations`.
Standard Workspace JSON and the **Elsakr Operations Hub** Custom HTML Block are
synced by installation and `bench --site <site> migrate`; the production rollout
already runs migration. The block's HTML/CSS/script loader are managed by
`elsakr_app.operations_workspace.setup_operations_workspace`; direct block edits
are overwritten by migration. The Workspace's Shortcuts table remains the
navigation registry; the app groups its permission-filtered response. Edit the
app sources for lasting layout changes. Production has not been deployed for
this change; use the normal release process above.

The Workspace uses **Operations** because ERPNext already reserves **Operation**
for a manufacturing DocType. A pre-model-sync patch renames the app's older
Workspace before the new JSON is synced. The rename keeps its saved layout and
shortcuts; reload Desk and use `/app/operations` after updating.

## Operations dashboard

Opening `https://elsakr-dev2.arab-erp.com/` redirects to
`/app/operations` (HTTP 302). Logged-out users sign in first and then
return to Operations. The logo, `/app`, and normal login use Operations as the
native Default Workspace for every current and future System User. Migration
reapplies this default; the User validation hook keeps it on later user saves.
Direct links to other workspaces, forms, and reports still work. Both **Disable System Update Notification** and
**Disable Change Log Notification** are enabled in System Settings. Reload open
Desk sessions to load these preferences. This is applied on the second
development site; production deployment is pending. Installation/migration
reapplies these app-managed settings through `elsakr_app.site_setup.setup_site_preferences`.
The existing software update/deployment process continues normally.

Open the standalone **Operations Dashboard** Workspace at `/app/operations-dashboard`. Use **اليوم**, **آخر ٧ أيام**, or **هذا الشهر** to refresh immediately. For a custom range, expand **التواريخ** (collapsed initially on phones), select the dates, and click **تحديث البيانات**. It opens with **اليوم** selected and both dates set to today. The six compact cards show net result, posted revenue, expenses, and total purchases during that range, plus customer debt and supplier dues as of the ending date. The previous navy/teal theme and soft card styling are restored. Net result remains revenue minus expenses; currency labels are separated from amounts. The daily chart compares revenue/expenses (grouped bars for a single activity date); **عرض القيم اليومية** expands an exact-values table for the activity chart; the ranked list shows the ten highest-selling Items by quantity from submitted Sales Invoices, with names and quantities together. Quantities use stock units, which may differ between Items. Values use the selected company currency.

The dashboard is active on `elsakr-dev2.arab-erp.com` after local synchronization. Production deployment has not been performed. The user needs read permission for GL Entry, Sales Invoice, Company, and Custom HTML Block. Reload Desk after updating the app. For this dashboard redesign, installation/migration must refresh both managed HTML blocks as well as serving the updated app JavaScript; a script-only refresh does not update the stored HTML/CSS.

## Item sizes and stock report filters

On the second development site, open `/app/item-size` (Arabic: **المقاس**) to
maintain size names. Item/Stock/System Managers can maintain sizes; stock,
sales, purchase, and accounts users can read/select them. Each size has one
required unique field, **المقاس**. In Item, choose **المقاس** after Item Group;
this is an optional Link field, so existing Items need no immediate changes.

In **Stock Balance** (رصيد المخزن) or **Stock Ledger** (حركات المخزن), choose
**المقاس** to restrict results to Items currently assigned that size. Existing
item, group, brand, warehouse and date filters continue to apply. An unused
size or a conflicting Item selection returns no rows. Leave size blank for
standard report behavior. Changing an Item's size changes how historical
movements are classified by this filter.

Reload Desk after updating. Installation and migration sync the master and
create/update `Item.custom_size` automatically. The feature is active on
`elsakr-dev2.arab-erp.com`; production deployment remains pending.

## Transaction size columns and retained tyre demo

The **المقاس** column now appears in transaction rows and is read-only, fetched
from the selected Item. Coverage: sales/purchase quotations and orders, invoices
(including returns), Delivery Note, Purchase Receipt, Material Request, Stock
Entry, Stock Reconciliation, Pick List, and packed rows on supported sales
parents. Server validation also fills/corrects the value for API saves. Reload
Desk for fresh table metadata. Existing submitted transactions are not backfilled.

Retained development data on `elsakr-dev2.arab-erp.com`:

| Item code | Size | Final total quantity |
| --- | --- | ---: |
| DEMO-TYRE-175-70-R13 | 175/70 R13 | 20 |
| DEMO-TYRE-185-65-R14 | 185/65 R14 | 21 |
| DEMO-TYRE-195-65-R15 | 195/65 R15 | 29 |
| DEMO-TYRE-205-55-R16 | 205/55 R16 | 16 |

Use Item Group `DEMO Tyres`, date 2026-10-23, and warehouses `DEMO Tyres Main - T`
and `DEMO Tyres Branch - T` in Stock Balance / Stock Ledger. Branch holds one
unit of each Item; the remaining quantity is in Main. Submitted documents:

- Purchase invoice `ACC-PINV-2026-00001` with stock update, 09:00.
- Sales invoice `ACC-SINV-2026-00001` with stock update, 10:00.
- Stock receipts/transfer/issue: `MAT-STE-2026-00001`, `MAT-STE-2026-00002`,
  `MAT-STE-2026-00003`, at 11:00, 12:00, 13:00.
- Stock reconciliation `MAT-RECO-2026-00001`, 14:00.

All are synthetic demo data deliberately retained for manual testing. They
include accounting postings from the demo invoices. The creation helper refuses
other sites and repeat creation; it is not part of installation or migration.
No production deployment was performed.

Stock Balance and Stock Ledger also show **المقاس** as a Link column after
Item Name, whether or not the size filter is selected. The column uses the
current Item size and is included in report output for export. Refresh the report
to load the added column. This change is active on the second development site.

## Tyre model with size variants

The second development site includes template `DEMO-TYRE-MODEL-X` (كاوتش تجريبي
موديل X) and three native Item Variants under Item Group `DEMO Tyre Variants`:

| Variant code suffix | Size | Retained stock |
| --- | --- | ---: |
| 185-65-R14 | 185/65 R14 | 18 |
| 195-65-R15 | 195/65 R15 | 27 |
| 205-55-R16 | 205/55 R16 | 36 |

Open `/app/item/DEMO-TYRE-MODEL-X` to inspect the template and its variants.
Use the size-specific variant in invoices. Purchase invoice
`ACC-PINV-2026-00002` and sales invoice `ACC-SINV-2026-00002` are submitted and
retained for testing, dated 2026-10-23. For report testing select the new Item
Group and the date, then choose a size. Earlier standalone tyre demos remain.

For another model, enable Has Variants and use Item Attribute `Item Size`
(Arabic label المقاس). Add the desired values to this attribute and create
variants through ERPNext's Create action. Saving a variant automatically creates
a matching Item Size master if missing and selects it in the Item's size Link.
Existing size masters are reused. Normal Item Size create permission is required
for new masters. Templates have no single size and transactions use their variants.
This feature is active locally; production deployment is pending.

## Sales Invoice: Include Payment (POS)

**Include Payment (POS)** is selected by default on new Sales Invoices. Clear it
for a credit invoice. The native payment
table appears in **Details**, immediately below the customer/invoice header. Its
width is limited to 760 px and adapts to smaller screens. Enter the payment amount in
one method or split it across several methods. ERPNext calculates Paid Amount
and Outstanding Amount and posts each payment to its configured account.

An applicable POS Profile supplies its configured payment methods. Without a
profile, the app loads enabled methods mapped to an enabled company Cash/Bank
ledger account. Configure company mappings under **Mode of Payment**; profile
methods also need correct accounts. Reload Desk after updating the app. For this dashboard redesign, installation/migration must refresh both managed HTML blocks as well as serving the updated app JavaScript; a script-only refresh does not update the stored HTML/CSS.

On `elsakr-dev2.arab-erp.com`, retained submitted examples dated 2026-10-23 are
`ACC-SINV-2026-00003` (EGP 1,000 Cash) and `ACC-SINV-2026-00004` (EGP 400 Cash +
EGP 600 Credit Card). Each invoice totals EGP 1,000 with zero outstanding. The
development Credit Card mapping was corrected from Debtors to the new
`DEMO POS Bank - T` bank ledger. Both examples have balanced GL entries and no
stock movements. These are synthetic test records. Production deployment is
pending; the demo helper does not run on installation/migration.

Variant size detection also recognizes `Size` and `المقاس`. A variant with
exactly one attribute uses its full value as size even when the attribute is
named Colour. For multiple attributes, use one recognized size attribute.
Saving a variant generates its display name from the template name plus all
full attribute values, replacing abbreviation-based names. Item codes remain
unchanged. The reported Colour/White Item was repaired on the second development
site; other existing variants update on save.

## Sales Invoice visibility in both editors

On the second development site, **Edit DocType** now matches the existing
**Customize Form** Hidden settings for Sales Invoice: eleven hidden fields/sections/
tabs, including Accounting Dimensions, Taxes, Tax Breakup, Pricing Rule Details,
Time Sheets, Payments and More Info tabs, Company Tax ID, Is Debit Note, and
Additional Discount Account, and Naming Series. Five existing explicit visible settings remain:
Scan Barcode, Tax ID, In Words, Rounded Total, and Base Rounded Total.

POS payment methods remain available in **Details** even though the old Payments
tab is hidden. These 16 visibility settings are stored in the app and reapplied
after installation/migration. To change them permanently, update
`elsakr_app/sales_invoice_visibility.py`. Reload Desk after updating.
Production deployment is pending.

## Enter a customer directly on Sales Invoice

New Sales Invoices keep the page at the customer header while the default POS
payment table opens below it. Typing a new Customer Name or replacing a selected
customer no longer raises the empty-address "Lead / Customer / Supplier" warning.
Reload Desk to load these fixes on the second development site; production
deployment is pending.

In **Customer Name**, search by name or phone and select an existing customer to
fill Phone and Address. Click the open icon beside a selected customer to open
the Customer record; after submission, the displayed Customer Name itself is
clickable. For a new customer, type the name and optionally enter
Phone and Address, add the invoice items, then Save. The app creates an
**Individual** Customer, a linked Contact when a phone is supplied, and a linked
Address when an address is supplied. No separate master forms are needed.
Only the customer name is required for this customer entry; normal invoice
requirements and master permissions still apply. Duplicate customer names must
be selected explicitly from the suggestions. Failed invoice saves roll back new
master records. Different supplied contact/address details add linked records
without overwriting existing primary records.

The simplified Customer form is preserved by the app, with primary address and
contact details in **Details** and the **Address & Contact** tab hidden. New
Customer forms default to **Individual**. App migration reapplies the captured
Customer Hidden settings from `elsakr_app/customer_setup.py`. Freeform invoice
addresses use the company's country (or site default) and need no separate City;
regular Address forms still require City. Reload Desk after updating.

This is applied on `elsakr-dev2.arab-erp.com`; production deployment is pending.

Sales Invoice Items open with these columns in order: **Item (2), المقاس (1),
Quantity (1), Rate (2), Amount (2)**. The numbers are the Configure Columns widths.
The app sets this layout when the form initializes, including for users with older
column preferences. Configure Columns can adjust it during the current form session.
Reload Desk to load these changes. Existing invoices keep their saved POS setting.

## Add a Customer with a phone in one save

On **Customer → New**, enter **Customer Name**, optionally enter **Phone** directly
below it, and Save. The app creates and selects the linked Contact automatically.
Salutation is hidden, Individual remains the default, and the primary
address/contact section appears after saving. Existing customers also show the
direct Phone input; saving a changed number selects a matching linked Contact or
creates a new primary Contact while retaining the previous number. Leaving Phone
blank preserves existing contact details. Invoice phone search finds these
customers through their linked Contacts. Normal Contact permissions apply.

Applied on `elsakr-dev2.arab-erp.com`. Reload Desk after updating. Production
deployment is pending; installation/migration preserves these settings.

## Customer unpaid-balance card

Selecting a Customer on Sales Invoice shows an orange card when they have a
positive unpaid balance in that invoice's company, formatted in company currency.
It shows the current net receivable balance through today, including receipts,
credits, opening entries, and posted invoices. It refreshes when the customer or
company changes or the form refreshes, and hides for zero/credit balances or no
customer. Users need read access to GL Entry, Sales Invoice, the Customer, and
the Company; existing record restrictions apply. This is an informational card.

**Naming Series** is hidden on Sales Invoice. Native numbering remains active;
if the site has no series default, setup uses its first configured series.
Applied on `elsakr-dev2.arab-erp.com`; reload Desk after updating. Production
deployment is pending.

## Faster Supplier and Purchase Invoice entry

**Supplier → New:** enter Supplier Name and optional Phone, then Save. New
suppliers default to Individual, and the linked Contact is created automatically.
Existing numbers can be changed directly; previous phone records are retained.
Contact/address cards and primary details appear in **Details** after saving.
The old Address & Contact tab and extra Supplier fields/sections are hidden.
Accounting and Settings remain available for account mappings and supplier holds.

**Purchase Invoice:** search Supplier Name by name or phone, or type a new name
with optional Phone and Address. Save the invoice to create and link the native
Supplier/Contact/Address automatically. Selecting an existing supplier fills its
details; use the open icon or read-only supplier name link to open its record.
Only the supplier name is required for this party entry; normal invoice and
master permissions and validations still apply. Duplicate names require explicit
selection, and failed invoice saves roll back new records.

The Item table starts with **Item, المقاس, Quantity, Rate, Amount** using widths
2/1/1/2/2. Naming Series is hidden with native numbering preserved. Supplier bill
number/date and header withholding controls remain available. Select **Is Paid**
to show native payment method, account, and amount controls in **Details**;
purchase invoices retain their native unpaid default. Payment accounting stays
native to Purchase Invoice.

An orange card shows what is currently owed to the selected supplier in the
invoice company, including posted purchases, payments, credits, and opening
entries through today. The amount uses company currency. Zero/credit balances
hide the card. Purchase Invoice/GL Entry read access and Supplier/Company access
are required; existing record restrictions apply.

These purchasing changes are applied on `elsakr-dev2.arab-erp.com`; reload Desk.
Installation/migration preserves them. Production deployment is pending.

Phone and Address on Sales Invoice and Purchase Invoice become read-only when an
existing customer or supplier is selected; they remain editable for a new inline
party. To change existing details, edit the Customer or Supplier record. Purchase
Invoice hides Apply TDS, Taxes and Charges Added, Taxes and Charges Deducted, and
Total Taxes and Charges. These form settings are active on the second development
site; reload Desk. Production receives them through migration.

The Operations Dashboard opens independently of Operations. It uses the single company automatically; there is no company selector or introductory header copy.

## Selling price on saved Items and variants

Open a saleable Item or size variant and edit **Selling Price** (**سعر البيع**),
then **Save**. Selling Price is required and must be greater than zero on new
and saved saleable Items and variants. The field remains visible after saving. It shows the current
selling Item Price, with its price list, currency, and stock unit beside it.
The list comes from the single Item Defaults price list when specified,
otherwise Selling Settings. Templates have no single selling price.

Sales Invoices use this Item Price as the base rate when they use the same
list, date, and unit. Customer/POS price lists, special customer prices, and
pricing rules can produce a different final Rate. Existing invoices keep their
rates. Multiple active general prices or quantity-specific prices must be
managed under **Item Price**. Normal Item Price permissions apply.

Applied on `elsakr-dev2.arab-erp.com`; reload Desk to load the field changes.
Production deployment is pending; installation/migration applies the metadata.

## Simplified stock and sales reports

Operations now links **البحث عن مخزون المقاسات** (Stock Size Search) in the
stock card and **تقرير المبيعات اليومي** (Daily Sales Summary) in the sales card.
Stock Size Search shows Item Name, Size, Warehouse, current Stock Quantity,
Stock UOM, Purchasing Price (MA), and Selling Price. The Item code column is removed;
code search and the Item filter remain available. Purchasing Price (MA) is the current
warehouse Bin valuation rate per stock unit in company currency, reflecting moving-average
cost when that valuation method is configured. It is not a historical invoice COGS value.
Selling Price uses today's general stock-unit Item Price from Selling Settings
(Standard Selling fallback), or the report's Selling Price List selection, in that
list's currency. Missing, ambiguous, or inaccessible selling prices remain blank;
party/batch/packing-specific and other-unit prices are excluded. Price columns are
240/220 px wide. These report changes are verified locally; production release is pending. Leave Warehouse blank to search all permitted warehouses in the
selected/default company. Search accepts part of an item code, item name, or size;
exact Size and Item filters can be combined. Zero balances are hidden; negative
balances remain visible. This is current physical stock, not historical or
reserved/available stock. Quantities in different units are not totaled.

Daily Sales Summary shows Date, Invoice, Customer, Customer Name, Invoice Total,
Outstanding Amount, and Status. Both dates default dynamically to today. Use the
Today button to reset them, or select a custom range, customer, status, or
Sales/Returns filter. Four summary cards and a teal daily-sales chart accompany
the invoice links and colored status/amounts. Only submitted invoices are
included; returns reduce sales. Net Sales excludes taxes; Invoice Total includes
taxes. All amounts use company currency. Outstanding is the current balance of
these invoices, not a historical receivables balance. Native report export and
print remain available. Existing report, company, and record permissions apply.

The reports and Operations shortcuts are synchronized on the second local
development site. Reload Desk after updating. Standard report/Workspace JSON is
synced during installation/migration; serve the updated Operations JavaScript
asset too. Production deployment has not been performed.

## Purchasing report and organized Operations cards

Each Operations card now lists records first, then reports at the bottom with a
subtle divider. The ordering uses the native permission-filtered links, so only
permitted reports appear.

In **المشتريات والموردين**, open **تقرير المشتريات اليومي** (Daily Purchase Summary).
It matches the sales report: Date, Purchase Invoice, Supplier, Supplier Name,
Invoice Total, Outstanding Amount, and Status; company/date/supplier/status and
Purchases/Returns filters; today defaults and a Today reset; four summary cards,
colored amounts/statuses, and a blue daily chart. Only submitted invoices count;
returns reduce purchases. Net Purchases excludes taxes, Invoice Total includes
taxes, and current outstanding follows the native party-account currency rules.
All displayed amounts use company currency. Export and print remain native.

Applied on `elsakr-dev2.arab-erp.com`; reload Desk. Production deployment remains
pending. Installation/migration must sync the report and Workspace, refresh the
managed Operations HTML Block for its divider CSS, and serve the updated
Operations JavaScript asset.

## Egyptian pound display

Installation/migration sets the native EGP currency symbol to **ج.م** and enables
currency-symbol display in Global Defaults. EGP remains the accounting currency
code; company and transaction currency codes are preserved. This is app-managed
and reapplied on migration, without editing the production Currency DocType.
Applied on `elsakr-dev2.arab-erp.com`; production release is pending. Reload Desk
after deployment to refresh cached currency symbols.

## Expense Entry inline rows

In **Expense Entry**, click Expense Entry Type or Amount in the Expenses table
to edit directly in the row. The separate row editor button is hidden; the
fetched Expense Entry Account remains read-only. Normal draft/submission and
accounting permissions still apply. Installation/migration maintains these
settings through app-owned Property Setters. Applied on
`elsakr-dev2.arab-erp.com`; reload Desk. Production deployment is pending.

## Compact dashboard and purchasing total

Dashboard expenses include only GL accounts with `account_type = "Expense"`,
excluding Cost of Goods Sold and other account types. The expense card, daily
chart, and revenue-minus-expenses net result share this calculation. This
2026-11-06 source change has not been deployed to production.


Operations Dashboard now shows six compact summary cards in three columns on
desktop and two on phones, with the previous navy/teal colors and soft
card styling. The tire-shop theme has been removed. Card, chart, ranking, and surrounding block spacing
are reduced; date controls retain touch-sized buttons.

**إجمالي المشتريات** totals submitted Purchase Invoices posted within the
selected inclusive dates, including taxes and deducting returns, using company
currency (`base_grand_total`). Drafts and cancellations are excluded. Native
Purchase Invoice permissions and row restrictions apply; users without purchase
read access see an unavailable indicator. This total is separate from supplier
dues and is not deducted again from net result. The same date presets/custom
range refresh all cards and charts.

Applied on `elsakr-dev2.arab-erp.com`; reload Desk. Production deployment remains
pending. Release the app source/assets and run normal migration to refresh both
managed dashboard HTML blocks and their CSS.

## Retargeting the stock-size shortcut

In Operations, keep the shortcut label **البحث عن مخزون المقاسات** when changing
its report target in Edit Workspace. This label identifies its stock-card slot;
the selected target still determines which report opens. It remains immediately
after **جرد المخزون**, before the other stock reports. Unknown shortcuts still
appear under additional tools, and native permissions still control visibility.

On 2026-11-01, production's target **Stock Size Search 2** (a saved Custom Report
based on Stock Size Search) was restored to that slot through a script-only
update of the managed Elsakr Operations Hub block. The live block temporarily
contains the corrected app script directly; no image deployment was run. Include
the JavaScript source fix in the next release so migration's normal asset loader
also uses the corrected grouping. The source Workspace's default report target
remains Stock Size Search; the saved report and its selected production target
remain site-owned.

## Customer collections and supplier payments

Both reports display Arabic titles, filters, columns, cards, charts and payment
actions even when Desk is in English. Tables use RTL; customer receipts use
**تحصيل** and supplier payments use **سداد**. Reload Desk to load the scripts.


Charts show outstanding amounts by customer/supplier, largest first, following
the report filters. Each party has one bar even with several invoices.


The Operations customer-balance shortcut opens **Simple Receivable Summary**.
The 2026-11-16 update adds:

- **Group By:** Customer, Invoice, Customer Group, or Territory, with expandable
  invoice details and totals that do not count group rows twice.
- Clickable Sales Invoice and Customer links, invoice total, total paid, separate
  credit notes, outstanding amount, posting/due dates, and days overdue.
- Five summary cards, a chart of outstanding balances by party, overdue colors, and **Overdue Only**.
- **Pay** on an invoice, **Pay Customer** for its displayed invoices, and
  **Pay Selected Invoices** for checked invoices belonging to one customer.

Report amounts come from native ERPNext Payment Ledger allocations through the
selected date, in company currency. Only open positive Sales Invoices count.
Payments/credits reduce invoice balances; unallocated advances and journal/opening
balances do not. This supersedes the old net-customer-GL view and can differ from
net customer debt. Paid totals apply only to the open invoices currently shown.
The supplier shortcut now opens the matching enhanced **Simple Payable Summary**:
Supplier, Invoice, Supplier Group or Country grouping, Purchase Invoice/Supplier
links, supplier invoice number, invoice total, paid, separate debit notes,
outstanding, due dates and days overdue. It includes the same five cards, a chart of outstanding balances by party, and Overdue Only filter. Its amounts use native Accounts Payable allocations
through the selected date in company currency. This also replaces its former net
supplier GL balance view; unallocated advances and journal balances are excluded.

Pay checks live permissions/outstanding and opens an **unsaved Receive Payment
Entry**. Review receipt amount, allocations, cash/bank account, and any required
bank reference before saving/submitting. A past report date does not backdate the
new payment. Select up to 200 invoices with the same customer, company, receivable
account, and currency; different accounts/currencies require separate entries.
Native payment terms, discounts, and validation remain active.

On the supplier report, **Pay**, **Pay Supplier** and **Pay Selected Invoices**
open an **unsaved Pay Payment Entry** for one or more invoices from one supplier.
Select up to 200 sharing company, payable account and currency. Cash/bank is the
paying account and the supplier payable account is the receiving account. Current
outstanding is checked again; invoice holds and native supplier payment holds
block preparation. Review the entry and submit normally; the report posts nothing.

On a draft Payment Entry, use the new **Get Outstanding Invoices** toolbar action
after selecting company, party, and the required accounts. It opens the native
posting/due-date and amount filter dialog; widen or clear the posting-date range
for older invoices. Existing reference rows require confirmation before
replacement. No submitted records are modified by either button.

Local development synchronization/checks target `elsakr-dev2.arab-erp.com`.
Production deployment is pending. Include the shared Python report/payment helpers, separate customer/supplier
endpoints, report sources, Payment Entry JavaScript/hook and Arabic translations in the normal source/asset
release; run migration and restart services, then reload Desk. No production
workflow or image release was performed for this change. Original ERPNext report
URLs remain available.
