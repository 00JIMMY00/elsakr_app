# Elsakr App

## Sales stock posting

Sales without **Update Stock** require a linked submitted **Delivery Note** to
post delivered stock. Use the native invoice-to-delivery action, retain the
invoice/item references, and avoid duplicating already delivered quantities.
Draft deliveries do not post stock. A production correction on 2026-11-03 created
16 linked deliveries, initially all submitted after the user enabled negative stock.
All 16 active deliveries now use مخزن ال31 - S after two native warehouse
amendments; the corrected item codes have no remaining negative warehouse balances.
See [CLIENT_UPDATES.md](CLIENT_UPDATES.md) for the operational status.

## Customer print formats

**Elsakr Quotation** and **Elsakr Sales Invoice** are the native default print
formats on production as of 2026-11-03. Refresh the document and select **Print**.
The Arabic A4 layouts use the existing **elsakr logo** Letter Head, with customer
details, items, optional sizes, quantities, prices, and totals. Quotations include
validity and supplied terms; invoices include applicable payments and submitted
outstanding balances. Drafts, cancellations, and credit notes are labelled.
Native **Letter Head** visibility remains available in Print.
Both formats end with the Arab ERP logo,
**بدعم من [Arab-ERP.com](https://arab-erp.com/ar)** with a bold blue website link, and the grey
**[تواصل معنا عبر واتساب](https://wa.me/201097072200)** link centered beneath the
attribution, without side lines. The company name appears in the header only.
The WhatsApp link opens a chat with 01097072200 using Egypt's country code.
Applied and verified through the live API on 2026-11-06. The logo is the public
site file `/files/arab_erp_logo.png`; retain it when moving/restoring the site.

The shared HTML/CSS lives in `elsakr_app/templates/print_formats/`;
`elsakr_app.print_formats.setup_print_formats` installs/updates both formats and
their native defaults after installation/migration. Edit these sources for
lasting changes; migration replaces direct edits to these two managed formats.
The logo remains in the site's existing Letter Head/File records. This was a
verified live metadata change through the native API, with no workflow/image
deployment. Include the local source in the next normal release.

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


On 2026-10-25, the missing production **Operations Dashboard** Workspace was
restored and verified in an authenticated browser at
[/app/operations-dashboard](https://elsakr.arab-erp.com/app/operations-dashboard).
Its definition had existed only in the development database. The standard
Workspace JSON is now included locally at
`elsakr_app/elsakr_app/workspace/operations_dashboard/operations_dashboard.json`
so app installation/migration can create it. Commit and push this fix to include
it in future production images. This was a live Workspace repair, not a new
image deployment; earlier pending-deployment notes below describe prior checks.

This is the Frappe app for changes specific to the Elsakr client. The single
production site is `elsakr.arab-erp.com`.

The local Bench also hosts `elsakr-dev2.arab-erp.com` with ERPNext and this app.
Its public hostname routes through this machine's Cloudflare Tunnel; see
[CLIENT_UPDATES.md](CLIENT_UPDATES.md).

The installed apps are declared in [apps.yaml](apps.yaml). See
[CLIENT_UPDATES.md](CLIENT_UPDATES.md) for the short update and deployment guide.
For ongoing work, see [project context](docs/PROJECT_CONTEXT.md),
[decisions](docs/DECISIONS.md), and [progress](docs/PROGRESS.md).

Production deployments run from `main` through GitHub Actions. CI installs the
apps and builds assets, then publishes a Docker image. The client machine pulls
that image and updates its containerized Frappe stack. The rollout clears the
site cache before installing each new app so Frappe discovers its DocTypes.
A failed rollout restores the previous image and the database and files backup.


The **Operations** Workspace (`/app/operations`) is a compact Arabic shop hub with
four quick creation actions and six grouped navigation cards: sales/customers, purchases/suppliers,
stock movement, items/sizes, accounts/profit, and expenses. All 31
shortcuts remain available under native ERPNext permissions; creation actions
also require Create permission. The responsive layout uses 16 px tool/action labels, 18 px card headings,
tighter card spacing, and dark mode. Actions and card headings use concise labels without descriptive captions.
The sales/customers card includes **عروض الأسعار** (Quotation), immediately after
Sales Invoice and before the reports. Applied on the second development site
and production on 2026-11-03; refresh Operations. Production was updated through
the native API without a new image release.
The accounts card includes **Payment Entry** as **قيد الدفع**, using the native DocType route and permissions.
The expenses card includes **Expense Entry Report** as **تقرير قيود المصروفات**,
with the existing report badge and native permissions. This link is applied on
the second development site; production deployment is pending.
The workspace ends after the cards, without a footer slogan.
Installation/migration syncs the standard Workspace and its app-managed HTML
block. It is activated on the second local development site; production
deployment is pending.

The **Operations Dashboard** standalone Workspace (`/app/operations-dashboard`) shows top-selling Items, daily income and expenses, and total customer/supplier balances. The compact Arabic layout uses the previous navy/teal theme with soft cards. Six small cards show net result (revenue minus expenses), revenue, expenses, total purchases, customer debt, and supplier dues, with named product ranking bars below. Use Today, Last 7 Days, or This Month, or expand **التواريخ** for custom dates; the initial range is Today (both dates set to today). Customer and supplier balances are as of the end date. It is activated on the second local development site; production deployment is pending.

Opening `https://elsakr-dev2.arab-erp.com/` now redirects to Operations (`/app/operations`),
with login first when needed. The logo and normal Desk/login entry open Operations
through the native Default Workspace setting for current and future System Users.
Direct links to forms/reports and Operations Dashboard remain available. Version update and release change-log popups are
disabled site-wide. Reload open Desk sessions to load these preferences.
Installation/migration reapplies them; production deployment is pending.

The **New** action opens the full form directly for Item, Customer, Supplier,
Sales Invoice, Material Request, Mode of Payment, and Item Size. This is active
on the second development site and will be applied to production by migration.

Items now support an optional **المقاس** (size) Link to the one-field **Item Size**
master, labelled **المقاس** in Arabic. Stock Balance and Stock Ledger include a
size filter that restricts their native calculations to matching Items. The
feature is activated on the second development site; production is pending.

Size is also shown automatically on sales/purchase transaction rows, stock
entries, reconciliation, material requests, and pick lists. The second development
site contains retained `DEMO-TYRE-*` Items and submitted demo transactions dated
2026-10-23 for manual testing; see CLIENT_UPDATES.md for balances and documents.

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
methods also need correct accounts. Reload Desk after updating the app.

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
For a replacement general stock-unit selling price, end the previous price
before the replacement starts. Item Price validation rejects new overlapping
periods. Existing overlapping records can be corrected in Item Price.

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
Saved copies of Stock Size Search honor supplied size, warehouse, item, search,
and selling price list filters even when the request asks for saved defaults.

On a phone, open **البحث عن مخزون المقاسات للجوال** from the Operations stock
card. The mobile report uses the same stock and price calculations and shows each
item/warehouse balance on an Arabic card. Search, Size, and Warehouse are visible
at the top. Expand **فلاتر إضافية** for Company, Item, and Selling Price List.
Use **عرض المزيد** to see more matches. On wider screens the mobile report shows
the native table, with the standard report actions available on both layouts.
Select an item name to open its Item record. Size, warehouse, and stock unit
appear as plain text.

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


**Simple Receivable Summary** now shows open Sales Invoices with clickable
invoice/customer links, Invoice Total, Total Paid, Credit Note, Outstanding Amount,
due dates, and days overdue. **Group By** supports Customer (default), Invoice,
Customer Group, and Territory. Group totals expand into invoices; **Overdue Only**
limits the report to late invoices. Five summary cards and a chart of outstanding balances by party
appear above the table. Totals count invoices once, independently of grouping. Charts show one bar per
customer or supplier, sorted by outstanding amount, and follow the report filters.

Balances use ERPNext's native Payment Ledger through the selected Date in company
currency, including allocated receipts, POS payments, and credit notes. Only open
positive Sales Invoices appear; paid totals cover those displayed invoices.
Unallocated advances and journal/opening balances are excluded, so these totals
can differ from a customer's net GL balance. Native company, customer, invoice,
and Payment Ledger row permissions apply.

**Simple Payable Summary** now has the same invoice view for Purchase Invoices:
Supplier, Invoice, Supplier Group, or Country grouping; supplier/invoice links;
supplier invoice numbers; Invoice Total, Total Paid, Debit Note, Outstanding
Amount, dates and overdue days; the same cards/chart and Overdue Only filter.
Native Accounts Payable allocations supply as-of amounts in company currency.
Unallocated advances and journal/opening balances are excluded, so this replaces
the former net supplier GL view. Paid totals cover only displayed open invoices.

Use **Pay** on an invoice, **Pay Customer** for all that customer's displayed
invoices, or select invoice checkboxes and click **Pay Selected Invoices**. The
selected invoices must share customer, company, receivable account, and currency
(maximum 200). The server checks current invoice balances and permissions and
opens an **unsaved Receive Payment Entry** using native terms, discounts, and
allocations. Review the cash/bank account and amounts, then save/submit normally.
A historical report's Pay action still uses today's remaining balance.

In the supplier report, **Pay**, **Pay Supplier**, or **Pay Selected Invoices**
opens an **unsaved Pay Payment Entry**, paying from cash/bank to the supplier's
payable account. Selected invoices must share supplier, company, payable account,
and currency (maximum 200). Invoice holds and native supplier payment holds are
honored. Review allocations, bank/cash account and bank reference, then save/submit.
Both reports share `invoice_balance_summary.py` and `invoice_payments.py`; their
public payment endpoints retain separate customer/supplier scopes.

Payment Entry also has a **Get Outstanding Invoices** toolbar button. Select
company/party/accounts first; it opens ERPNext's native date/amount filter dialog.
Adjust its posting-date range to include older invoices when needed. Replacing
existing reference rows asks for confirmation. Drafts only; submitted/cancelled
entries retain native behavior.

Implemented and checked on `elsakr-dev2.arab-erp.com` on 2026-11-16. Production
release is pending. Deploy the app source/assets, run normal migration, restart
services, and reload Desk to load the Payment Entry hook and report scripts.
The original ERPNext reports remain available at their existing URLs.
