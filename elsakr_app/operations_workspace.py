"""Install the app-owned navigation block for the Operations Workspace."""

from pathlib import Path

import frappe

MOBILE_STOCK_REPORT = "Stock Size Search Mobile"


def setup_operations_workspace():
	folder = Path(__file__).parent / "public" / "html"
	values = {
		"html": (folder / "operations_workspace.html").read_text(),
		"style": (folder / "operations_workspace.css").read_text(),
		"script": (
			"frappe.require('/assets/elsakr_app/js/operations_workspace.js', "
			"() => window.elsakrOperationsWorkspace.mount(root_element));"
		),
		"private": 0,
	}
	name = "Elsakr Operations Hub"
	if frappe.db.exists("Custom HTML Block", name):
		frappe.db.set_value("Custom HTML Block", name, values)
	else:
		frappe.get_doc({"doctype": "Custom HTML Block", "name": name, **values}).insert(
			ignore_permissions=True
		)

	setup_mobile_stock_shortcut()


def setup_mobile_stock_shortcut():
	workspace = frappe.get_doc("Workspace", "Operations")
	if any(row.type == "Report" and row.link_to == MOBILE_STOCK_REPORT for row in workspace.shortcuts):
		return

	# Add the managed shortcut without rewriting site-specific Workspace content or shortcuts.
	workspace.append(
		"shortcuts",
		{
			"label": "البحث عن مخزون المقاسات للجوال",
			"link_to": MOBILE_STOCK_REPORT,
			"type": "Report",
			"report_ref_doctype": "Stock Ledger Entry",
		},
	).insert(ignore_permissions=True)
	workspace.clear_cache()
