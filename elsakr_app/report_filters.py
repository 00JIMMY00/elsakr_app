from pathlib import Path

import frappe
from frappe.desk.query_report import get_script as get_standard_script
from frappe.desk.query_report import run as run_standard_report
from frappe.utils import sbool

from elsakr_app.overrides.report import STOCK_REPORTS


@frappe.whitelist()
def get_script(report_name: str):
	result = get_standard_script(report_name)
	if report_name in STOCK_REPORTS:
		# Append to the standard script to retain ERPNext filters, formatters and actions.
		script = Path(frappe.get_app_path("elsakr_app", "public", "js", "stock_size_filter.js"))
		result["script"] += "\n" + script.read_text(encoding="utf-8")
	return result


@frappe.whitelist()
def run(
	report_name,
	filters=None,
	user=None,
	ignore_prepared_report=False,
	custom_columns=None,
	is_tree=False,
	parent_field=None,
	are_default_filters=True,
):
	if filters and sbool(are_default_filters):
		values = frappe.parse_json(filters)
		if isinstance(values, dict) and any(
			values.get(key)
			for key in ("custom_size", "warehouse", "item_code", "search", "selling_price_list")
		):
			report = frappe.get_cached_doc("Report", report_name)
			if report.report_type == "Custom Report" and report.reference_report == "Stock Size Search":
				are_default_filters = False
	return run_standard_report(
		report_name=report_name,
		filters=filters,
		user=user,
		ignore_prepared_report=ignore_prepared_report,
		custom_columns=custom_columns,
		is_tree=is_tree,
		parent_field=parent_field,
		are_default_filters=are_default_filters,
	)
