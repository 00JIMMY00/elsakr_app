"""Use the desktop stock report's data and permission checks."""

from elsakr_app.elsakr_app.report.stock_size_search.stock_size_search import execute as stock_search


def execute(filters=None):
	return stock_search(filters)
