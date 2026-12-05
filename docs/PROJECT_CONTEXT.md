# Project context

## Purpose and scope

`elsakr_app` is the Frappe app for Elsakr-specific changes. The repository also defines the app list and Docker deployment for the single production site, `elsakr.arab-erp.com`. The app includes a standard public `Operations` Workspace in the Elsakr App module. Its app-managed **Elsakr Operations Hub** Custom HTML Block renders a compact Arabic RTL layout with permission-aware creation actions and six navigation cards. Each card places record links first and reports last, with a subtle divider only when both kinds are visible. Actions and card headings have no descriptive captions; loading/error messages use formal Arabic. The introductory banner, section headings, search, and category filters were removed at the user's request. The stock-size shortcut retains its stock-card slot by its stable Arabic label `البحث عن مخزون المقاسات` when its report target is changed, while routing still uses the selected target. The Workspace's shortcuts remain the registry for existing ERPNext records and reports; the client uses the native `frappe.desk.desktop.get_desktop_page` permission-filtered response and route generator. The sales/customers card includes Quotation (عروض الأسعار) after Sales Invoice, before the report group, using the native List route and permissions. Quotation navigation was applied to production through the native Workspace/block APIs on 2026-11-03, preserving existing site-owned shortcut targets; no image release was run. The accounts card includes the native Payment Entry shortcut (قيد الدفع), while the expenses card includes Expense Entry Report (تقرير قيود المصروفات), both using native access checks. Create actions also check native boot Create permissions. The block has scoped shadow-root CSS with 16 px tool/action labels and 18 px card headings, tighter card padding/gaps, and reduced native wrapper padding scoped to its own block instance. It supports responsive and dark-theme layouts, and loading/empty/error/retry states; it adds no financial queries or business-data writes. `operations_workspace.py` updates the managed block after installation/migration. `hooks.py` requires ERPNext, installs the Item size Link field after installation/migration, overrides the Report controller for size filtering in Stock Balance/Stock Ledger, and extends those reports' scripts through the `get_script` endpoint override. `patches.txt` includes a pre-model-sync patch to rename the original `Operation` Workspace, whose route conflicts with ERPNext's manufacturing Operation DocType. Standard Workspace JSON is synced on app installation and migration.

The app also includes a public standalone `Operations Dashboard` Workspace. Two app-managed Custom HTML Blocks show company/date filters, a compact RTL grid of six cards (net result, revenue, expenses, purchases, customer debt, and supplier dues), a daily income/expense chart, and named ranking bars for the ten best-selling Items. Quick Today/Last 7 Days/This Month presets and collapsible date controls share a single data request across both blocks. Currency labels are separated from amounts; a single activity date uses grouped bars instead of a line. The activity chart is responsive SVG with an expandable daily-values table. A read-only API uses submitted Sales Invoice Items, non-cancelled GL Entries, and permission-filtered submitted Purchase Invoices, scoped to a permitted company. Purchases sum signed `base_grand_total` within the selected inclusive dates, including taxes and deducting returns; users without Purchase Invoice read access receive an unavailable total. Net result remains revenue minus expenses. The previous navy/teal theme and soft cards are restored, with three summary columns on desktop and two on phones. The rejected tire-shop theme is removed; the purchasing total and compact layout remain. Both block instances trim only their own native wrapper padding. The default range is today only in the UI and when API dates are omitted; receivables/payables are balances as of the end date. The blocks are installed after app install/migration and the standard Workspace JSON is synced with the app.

The app also defines the `Item Size` master (Arabic label «المقاس») with one
required, unique `size` field, and the optional Item Link `custom_size`. Stock
Balance and Stock Ledger display a size Link column after Item Name and accept the same optional Link filter. The column uses the current Item size and is also included in the server report output for export. Report execution
intersects the selected size with item/group/brand choices before calling the
native ERPNext calculation; no match returns empty rows. Reports without a size
filter retain the native execution path. Size filtering uses the Item's current
classification, including for historical stock movements.

Transaction child rows also carry read-only `custom_size`, fetched from the
selected Item and synchronized on server validation. Coverage includes sales
and purchase quotations/orders/invoices, Delivery Note, Purchase Receipt,
Material Request, Stock Entry, Stock Reconciliation, Pick List, and Packed Item
rows on supported parents. Existing submitted transactions are not backfilled.
The explicit `elsakr_app.demo.create_tyre_demo` helper is restricted to the
second development site and never runs from installation or migration.

Item variants synchronize `custom_size` from `Item Size`, `Size`, or `المقاس` attributes on validation. A variant with only one attribute uses that value even if the attribute has another name. Multi-attribute variants require one recognized size attribute for automatic size selection. Variant display names use the template name followed by all full attribute values; Item codes remain unchanged. Matching Item Size master
records are created automatically from nonempty attribute values when missing, using normal Item Size create permissions within the Item save transaction; existing records are reused. Templates carry no single size. Regular Items remain
unchanged. `elsakr_app.variant_demo.create_variant_demo` is an explicit,
development-only retained example and is never invoked by migration.

Saved saleable Items and variants expose the native `standard_rate` control as
Selling Price. It is mandatory and must be greater than zero for new and saved
saleable Items and variants; templates and non-saleable Items are exempt.
The form retains list/currency/UOM context without the explanatory caption.
`item_pricing.py` loads the applicable general stock-UOM Item Price
for today, using the unique Item Defaults price list or the Selling Settings
list (Standard Selling fallback). Explicit edits update/create Item Price during
the Item save transaction with normal permissions and stale-edit protection.
The Item script displays list/currency/UOM context. Multiple active general or
quantity-specific prices require the native Item Price editor. Templates have
no selling price. Invoice price selection and pricing rules remain native.

New Sales Invoices default `is_pos` to 1 through an installation/migration
Property Setter. Existing saved values are preserved. The form initializes its
Items grid to Item (2), المقاس (1), Quantity (1), Rate (2), Amount (2), replacing
older in-memory grid preferences for that form session. A selected customer has
an open-record icon during entry and a clickable Customer Name in read-only
mode, routed by the actual Customer ID.

Sales Invoice uses an app controller subclass to populate enabled company Cash/Bank
payment methods when Include Payment (POS) has no applicable POS Profile. Existing
profiles retain native ERPNext behavior. A DocType script corrects the section collapse dependency and opens the native
payment table in Details, below the customer header, when POS is selected. The
table is capped at 760 px and fits narrower screens. Payment allocation and ledger posting
remain native. The explicit `elsakr_app.payment_demo.create_payment_demo` helper
is restricted to the second development site and retains synthetic accounting
examples without stock movements; migration never invokes it.

The app also reapplies 16 selected Sales Invoice Hidden settings after install
and migration, keeping database DocFields used by Edit DocType aligned with
Property Setters used by Customize Form. Eleven selected fields/sections/tabs are
hidden and five remain visible. The snapshot lives in
`elsakr_app/sales_invoice_visibility.py`; ERPNext source is not edited. Naming
Series is hidden and defaults to the site's first configured series if no default
exists. The form reapplies its hidden state after the native controller refresh.

Sales Invoice displays an orange unpaid-balance card for a selected customer
with a positive net receivable balance in the invoice company. A read-only API
in `customer_balance.py` sums non-cancelled receivable GL debit minus credit
through today in company currency, including payments, credits, and opening
entries. It checks Customer/Company access and Sales Invoice/GL Entry read
permissions, and applies GL row restrictions. Draft invoices are not posted;
submitted invoices are included in the customer's current balance. The card
refreshes on customer/company selection and form refresh, hides for zero/credit
balances or no customer, and rejects outdated responses. It does not persist
values or change the invoice.

Sales Invoice also supports inline Customer Name autocomplete, optional Phone, and optional
Address. Existing customers can be found by name/ID or linked Contact phone; selection
loads their details. The controller resolves new Individual customers and linked native
Contact/Address records during `before_validate`, with normal permissions and rollback
inside the invoice save transaction. Exact unambiguous names are reused. Freeform
invoice addresses may omit City through a scoped hidden Address flag; ordinary addresses
retain the City requirement through client metadata and a validation hook. Country uses
the company/site default. The native Customer Link, party defaults, and accounting remain
in use. `customer_setup.py` installs these fields, captures the development Customer
Hidden settings and Individual default, and `public/js/customer.js` moves primary
address/contact details into Details while hiding the old tab. Customer also has
an optional direct Phone input (`custom_phone`) beside Customer Name. The Customer
`before_save` hook in `customer_phone.py` uses native Contact creation for a new
phone and reuses/creates a primary linked Contact for later changes. Native
`mobile_no` fetching remains intact; Salutation and the duplicate read-only Mobile
No are hidden. New Customer forms hide the primary address/contact section until
saved. Normal permissions and the Customer transaction apply.

Supplier and Purchase Invoice now have purchasing counterparts of these flows.
`supplier_setup.py` installs direct Supplier Phone and Purchase Invoice Supplier
Name/Phone/Address fields, Individual Supplier and native series defaults, and
explicit visibility settings. `supplier_phone.py` synchronizes native Contacts
on Supplier save; `public/js/supplier.js` moves linked cards and primary details
into Details while hiding the old tab. The Purchase Invoice subclass resolves
new suppliers/details during `before_validate`; `invoice_supplier.py` provides
permission-aware name/phone search and detail loading. New masters stay within
the invoice transaction, with no permission bypass or separate commit.

`public/js/purchase_invoice.js` provides the matching Item/size/quantity/rate/amount
grid, Supplier links, hidden naming series, and native Paid payment controls in
Details (one method/account/amount, with the native unpaid default retained).
Supplier bill references remain. Apply TDS and the added/deducted/total tax summary fields are hidden; native tax calculations remain active. `supplier_balance.py`
shows positive net payable GL credit minus debit through today in company currency,
with Supplier/Company access checks, Purchase Invoice/GL Entry read permissions,
GL row restrictions, and protection against stale balance responses. The existing
sales/customer modules remain separate and unchanged.

Quick Entry is disabled for Item, Customer, Supplier, Sales Invoice, Material
Request, and Mode of Payment through app-managed DocType Property Setters after
install/migration. The app's own Item Size DocType also has Quick Entry disabled.
The normal New action for these records opens the full form directly.

`branding.py` manages the Elsakr Website/Navbar identity after installation and
migration, overriding shared theme defaults with the user-supplied `tire-loader.webp`
animation, a still SVG derivative for the logo, and an ICO favicon derived from
the supplied SVG artwork. Supplied GIF/SVG alternatives are retained unchanged.
The WebP has 40 frames and rotates in place without additional CSS rotation. `public/css/branding.css` is included on Desk
and website pages, sizes the login identity, and displays the supplied animation in the native startup
splash and blocking-request wheel without replacing Frappe's loading lifecycle.
Reduced-motion preferences select the still tire. CSS URLs carry a version for proxy
cache refreshes. Applied and browser-verified on the second development site;
production deployment remains pending.

The app owns six standard Script Reports under `elsakr_app/elsakr_app/report`:
`Stock Size Search Mobile` delegates to the standard `Stock Size Search`
calculation and uses the same shipped report roles and reference DocType. It
uses Frappe's query-report route, linked filters, and actions. Below 768 px it
renders Arabic RTL result cards in batches of 24. The Operations setup adds
its permission-filtered stock shortcut after installation or migration,
preserving the site's existing Workspace shortcuts.
`Stock Size Search` reads current Bin quantities, joins current Item sizes, and
applies Item/Warehouse match conditions within a permitted company. It hides zero
balances and avoids summing different stock units. It displays Item Name without an Item code column, current warehouse Bin valuation rate as Purchasing Price (MA) in company currency, and today's general stock-UOM selling Item Price in its price-list currency. The optional Selling Price List filter overrides Selling Settings (Standard Selling fallback). Prices use native read/row permissions; unavailable or ambiguous selling prices remain blank. Purchasing cost follows the native valuation method (Moving Average on the checked second development site). `Daily Sales Summary` reads
submitted Sales Invoices with permission-aware `frappe.get_list`, includes signed
returns, and presents invoice totals/current outstanding in company currency,
four summary cards, and a daily bar chart. Both sales dates default to today in
the browser and server. Company/date/status/customer/type filters are native
report controls. Standard JSON installs the reports and adds their links to the
stock and sales Operations cards. `Daily Purchase Summary` mirrors the sales report
for Purchase Invoices and suppliers, with a blue chart, today defaults, signed
returns, company-currency totals, and current outstanding. It uses native
Purchase Invoice permissions; its shortcut sits in the purchasing card. Report
links are grouped after records for every card, including additional tools.
The managed HTML Block CSS supplies the divider and is refreshed on migration.
`Simple Receivable Summary` now shows open positive Sales Invoices using native
ERPNext Accounts Receivable Payment Ledger calculations through the selected
date, in company currency. It includes invoice/customer links, invoice total,
paid, credit note, outstanding, due dates and overdue days, five native summary
cards and a chart of outstanding balances by party. Customer (default), Invoice, Customer Group and
Territory grouping retain invoice rows without double-counting summaries; an
Overdue Only filter is optional. Company/customer/invoice listing permissions and
native Payment Ledger match conditions apply. Unallocated advances and journal
balances are excluded, so this invoice collection view differs from net GL debt.
Paid totals refer only to displayed open invoices.

`Simple Payable Summary` mirrors the invoice view for positive open Purchase
Invoices using native Accounts Payable Payment Ledger amounts. Its group options
are Supplier (default), Invoice, Supplier Group and Country. It displays supplier
invoice numbers and separate Debit Notes, with the same invoice totals, paid,
outstanding, overdue controls, cards and chart. Supplier/Purchase Invoice listing
permissions and Payment Ledger match conditions apply. Unallocated advances and
journal/opening balances are excluded; this supersedes its net GL balance view.
Both reports share `invoice_balance_summary.py` for native calculations,
permission-aware scoping, grouping, cards and charts. Charts aggregate filtered
invoice outstanding by party ID, largest first, independently of table grouping.
Duplicate party names include IDs; all parties remain represented. Both reports
explicitly display their own titles, controls, columns, cards and chart labels in
Arabic regardless of Desk language, with RTL tables. Native identifiers/grouping
values and saved party names are retained.

Separate whitelisted `receivable_payments.make_payment_entry` and
`payable_payments.make_payment_entry` endpoints delegate to `invoice_payments.py`.
They check create/read permissions and current outstanding and return unsaved
native Receive (customer) or Pay (supplier) Payment Entries for up to 200 invoices
sharing party, company, receivable/payable account and currency. Native per-invoice
mapping preserves terms, discounts and references. For suppliers the bank/cash
account is `paid_from` and the payable account is `paid_to`; invoice holds and
native supplier holds are honored. Report row Pay, party-group Pay Customer/Pay
Supplier and checkbox Pay Selected Invoices actions open the entries. Historical
report dates do not backdate payments or allocate historical balances.
`public/js/payment_entry.js` adds the draft-only toolbar action for the native
outstanding-invoice picker for both party types, confirming reference replacement.
Neither reports nor actions save/submit business documents.

Both reports retain Operations' existing Arabic shortcut labels and native ERPNext
report URLs remain available. Customer and supplier invoice views were checked
locally on 2026-11-16; production release is pending.

## Source of truth

Production's native **Allow Negative Stock** preference was observed enabled on
2026-11-03 after the user changed it. The one-time correction for submitted
invoices without Update Stock created 16 linked Delivery Notes on their original
dates, all submitted and verified against stock/accounting entries during the
initial correction. Subsequent warehouse-correction status is tracked in
`docs/PROGRESS.md` and `CLIENT_UPDATES.md`. Two native amendments subsequently
corrected the source warehouse to مخزن ال31 - S; all 16 active deliveries use it
and the corrected item codes have no remaining negative warehouse balances.
This is site-owned business configuration/data;
no app setup hook changes the setting or repeats the correction.

Customer printing uses two app-managed custom Jinja Print Formats,
`Elsakr Quotation` and `Elsakr Sales Invoice`, with a shared Arabic RTL A4
template/CSS under `elsakr_app/templates/print_formats/`. The installation and
migration hook `print_formats.setup_print_formats` updates both records and
native DocType default-print-format Property Setters. Layouts read the existing
enabled `elsakr logo` Letter Head's image/content without copying or changing the
logo records, and respect native no-letterhead/print permissions. Missing named
branding falls back to the supplied native letterhead. They show essential
customer/item/size/totals data, optional dates/terms, payments, and submitted
outstanding in party-account currency. They do not calculate or post accounting
values. Live production formats/defaults were applied through the native API on
2026-11-03 and verified with native rendering and an invoice PDF; no image release
was run. Both formats are installed on the second development site. Local source
still needs inclusion in a normal release for future migration management.
Both customer formats now include a shared Arab ERP marketing footer with a
logo and `بدعم من Arab-ERP.com` with a bold blue website link to
`https://arab-erp.com/ar`, a grey Arabic
WhatsApp contact label linked to `https://wa.me/201097072200`. Applied through
the live API on 2026-11-06. The supplied provider logo is stored as the public
site File `/files/arab_erp_logo.png`; retain/restore it with site files on other
environments, separately from the existing Elsakr Letter Head.
The marketing footer uses Arabic RTL text centered beneath the attribution,
without side rules;
the repeated company name is omitted from the bottom footer.

The standalone dashboard definition is `elsakr_app/elsakr_app/workspace/operations_dashboard/operations_dashboard.json`. It was missing from Git despite existing in the development database. On 2026-10-25 the definition was exported into the app and the missing production Workspace was restored from that same JSON through the native API. Authenticated production browser/API checks passed. This source fix still needs committing and pushing; no new production image was deployed for the repair. Standard Workspace sync creates it on installation/migration; `dashboard_setup.py` maintains its two HTML blocks.

- `elsakr_app/`: Python app, hooks, modules, and patches.
- `apps.yaml`: installed apps, repository branches, and Frappe branch. Currently Frappe v15, ERPNext `version-15`, `arab_erp_theme` `develop`, and this app at the workflow commit.
- `.github/workflows/ci.yml`: builds and publishes an image on every push to `main` or manual dispatch, then deploys it through the client machine's self-hosted runner.
- `.github/workflows/linter.yml`: pull request pre-commit and Semgrep checks, plus a dependency audit.
- `deploy/`: Docker image, Compose stack, server bootstrap, and rollout script.
- `CLIENT_UPDATES.md`: operator instructions for updates and first-time setup.

## Deployment flow

Server Scripts are enabled in production's common Bench configuration as of
2026-10-29. The `sites` Docker volume persists the flag, and the Compose
configurator reapplies `bench set-config -g server_script_enabled true` on future
deployments. The flag is Bench-wide; this stack remains dedicated to Elsakr.
The initial change was applied directly without an image build or migration;
its source/documentation commit skips CI.

The build fetches the latest commits from the refs in `apps.yaml`, packages the apps into a GHCR image, and passes its digest to the deployment job. The client machine runs the Docker stack; its frontend listens on `127.0.0.1:8000` behind Cloudflare Tunnel. The rollout script pulls the image, backs up the existing site, and clears the site cache in the new stack before each new app install so Frappe discovers its DocTypes. It then migrates, refreshes caches, and checks the site. On a failed update, it attempts to restore the previous image and site backup. A first install has no previous release to restore.

The repository documents the deployment mechanism; it does not itself prove the current production image or site health. Confirm those in GitHub Actions and on the live site before recording a release as deployed.

## Local work

The app is in a Bench workspace. The local Bench contains `elsakr-dev.arab-erp.com` and `elsakr-dev2.arab-erp.com`; the latter was created with Frappe, ERPNext, and `elsakr_app` on 2026-10-23. The Bench uses DNS multitenancy on port 8000, so requests to the new site require its hostname in the Host header. Its scheduler is disabled, matching the existing Elsakr development site. The production Docker deployment is separate and does not create or update this local site. Run focused checks for changed code or configuration. Follow `AGENTS.md` when updating the tracking files.

The local machine's Cloudflare Tunnel forwards development hostnames, including `elsakr-dev2.arab-erp.com`, to the Bench on `http://localhost:8000`. Cloudflare's authoritative DNS resolves the new hostname, and its external HTTPS route returned HTTP 200 on 2026-10-23.

The Operations Dashboard opens independently of Operations. It uses the single company automatically; there is no company selector or introductory header copy.

`site_setup.py` manages native site preferences after installation/migration: the root URL redirects with HTTP 302 to `/app/operations`, and System Settings disables update-available and change-log popups. These preferences were applied to the second development site on 2026-10-25. Guests reach native login with the Operations return destination; production application remains pending.
The app `home_page` hook points to `app/operations`. Setup applies the native
User `default_workspace=Operations` to current System Users; a User validation
hook runs after native user-type calculation to retain this default for future
Desk users and later saves. Native login and logo/empty Desk routing use that
default without client router overrides. Explicit deep links remain available.

`currency_setup.py` sets the native EGP symbol to `ج.م` and enables symbol display
in Global Defaults after installation/migration. It preserves currency codes and
company currencies. Applied on the second development site on 2026-11-01;
production deployment remains pending. Existing Desk sessions need a reload.

`expense_entry_setup.py` uses native Property Setters after installation/migration
to enable inline editing on Expense Entry Detail and in-place editing on the
parent Expenses table, hiding the expanded row editor button. The fetched
account remains read-only. It skips sites without the expense child DocType.
Applied on the second development site; production deployment is pending.

On 2026-11-01, production's stock-size shortcut was observed targeting the saved
Custom Report `Stock Size Search 2` (reference `Stock Size Search`). Its live
managed Operations Hub block was repaired with an inline copy of the corrected
app script, keeping the Workspace/report records unchanged. Production browser
checks confirmed the link immediately after Stock Reconciliation and successful
report navigation. This was a metadata repair, not an image release; the source
JavaScript change must ship before migration restores the normal asset loader.
