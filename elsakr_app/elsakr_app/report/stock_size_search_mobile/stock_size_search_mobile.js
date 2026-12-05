(() => {
	const name = "Stock Size Search Mobile";
	const title = "البحث عن مخزون المقاسات للجوال";
	const labels = {
		search: "بحث بالصنف أو المقاس",
		custom_size: "المقاس",
		warehouse: "المخزن",
		company: "الشركة",
		item_code: "الصنف",
		selling_price_list: "قائمة أسعار البيع",
	};
	const moreFilters = ["company", "item_code", "selling_price_list"];
	const pageSize = 24;
	const escape = (value) => frappe.utils.escape_html(String(value));
	const itemLink = (value, itemCode) => {
		const label = `<bdi>${escape(value ?? "")}</bdi>`;
		return itemCode ? frappe.utils.get_form_link("Item", itemCode, true, label) : label;
	};
	const price = (row, type) => {
		const value = row[`${type}_price`];
		return value == null
			? "—"
			: escape(
					frappe.format(
						value,
						{ fieldtype: "Currency", options: `${type}_currency` },
						{ inline: true },
						row,
					),
				);
	};

	function setupFilters(report) {
		report.page.set_title(title);
		if (!document.getElementById("stock-mobile-styles")) {
			const style = document.createElement("style");
			style.id = "stock-mobile-styles";
			style.textContent = `{% include "elsakr_app/public/css/stock_size_search_mobile.css" %}`;
			document.head.append(style);
		}

		const more = document.createElement("details");
		more.className = "stock-mobile-more";
		more.dir = "rtl";
		more.innerHTML = '<summary>فلاتر إضافية</summary><div class="stock-mobile-fields"></div>';
		report.page.page_form[0].append(more);
		const optional = more.querySelector(".stock-mobile-fields");
		for (const field of report.filters) {
			const id = `stock-mobile-${field.df.fieldname}`;
			field.input.id = id;
			if (field.df.fieldname === "search") {
				field.input.enterKeyHint = "search";
				field.input.addEventListener("keydown", (event) => {
					if (event.key === "Enter" && !event.isComposing) field.input.blur();
				});
			}
			const label = document.createElement("label");
			label.htmlFor = id;
			label.textContent = field.df.label;
			field.wrapper.prepend(label);
			if (moreFilters.includes(field.df.fieldname)) optional.append(field.wrapper);
		}
		more.open = report.filters.some(
			(field) =>
				moreFilters.includes(field.df.fieldname) &&
				field.value &&
				field.value !== field.df.default,
		);
	}

	function card(row) {
		const quantityClass = row.actual_qty < 0 ? "stock-mobile-qty-negative" : "";
		return `<article class="stock-mobile-card">
			<header>
				<div>
					<div class="stock-mobile-size"><bdi>${escape(row.custom_size || "—")}</bdi></div>
					<h3>${itemLink(row.item_name, row.item_code)}</h3>
				</div>
				<div class="stock-mobile-qty ${quantityClass}">
					<span>الكمية</span>
					<strong><bdi>${escape(frappe.format(row.actual_qty, { fieldtype: "Float" }, { inline: true }))}</bdi></strong>
					<bdi>${escape(row.stock_uom || "")}</bdi>
				</div>
			</header>
			<div class="stock-mobile-warehouse"><span>المخزن</span><bdi>${escape(row.warehouse)}</bdi></div>
			<dl class="stock-mobile-prices">
				<div><dt>سعر البيع</dt><dd><bdi>${price(row, "selling")}</bdi></dd></div>
				<div><dt>سعر الشراء (متوسط متحرك)</dt><dd><bdi>${price(row, "buying")}</bdi></dd></div>
			</dl>
		</article>`;
	}

	function renderCards() {
		const report = frappe.query_report;
		const target = report.$report[0];
		target.querySelector(".stock-mobile-results")?.remove();
		const results = document.createElement("section");
		results.className = "stock-mobile-results";
		results.dir = "rtl";
		results.lang = "ar";
		results.setAttribute("aria-label", "نتائج البحث");
		results.innerHTML = `
			<p class="stock-mobile-count" aria-live="polite"></p>
			<div class="stock-mobile-cards"></div>
			<button type="button" class="btn btn-default stock-mobile-next">عرض المزيد</button>`;
		target.append(results);

		const rows = report.data;
		const cards = results.querySelector(".stock-mobile-cards");
		const count = results.querySelector(".stock-mobile-count");
		const next = results.querySelector(".stock-mobile-next");
		const number = new Intl.NumberFormat("ar-EG");
		let shown = 0;
		function showMore() {
			const batch = rows.slice(shown, shown + pageSize);
			cards.insertAdjacentHTML("beforeend", batch.map(card).join(""));
			shown += batch.length;
			count.textContent = `عرض ${number.format(shown)} من ${number.format(rows.length)} نتيجة`;
			next.hidden = shown >= rows.length;
		}
		next.addEventListener("click", showMore);
		showMore();
	}

	frappe.query_reports[name] = {
		filters: [
			{ fieldname: "search", fieldtype: "Data" },
			{ fieldname: "custom_size", fieldtype: "Link", options: "Item Size" },
			{
				fieldname: "warehouse",
				fieldtype: "Link",
				options: "Warehouse",
				get_query: () => ({
					filters: {
						company: frappe.query_report.get_filter_value("company"),
						is_group: 0,
					},
				}),
			},
			{
				fieldname: "company",
				fieldtype: "Link",
				options: "Company",
				default: frappe.defaults.get_user_default("Company"),
			},
			{ fieldname: "item_code", fieldtype: "Link", options: "Item" },
			{
				fieldname: "selling_price_list",
				fieldtype: "Link",
				options: "Price List",
				get_query: () => ({ filters: { selling: 1, enabled: 1 } }),
			},
		].map((filter) => ({ ...filter, label: labels[filter.fieldname] })),
		onload: setupFilters,
		after_datatable_render: renderCards,
		formatter(value, row, column, data, defaultFormatter) {
			switch (column.fieldname) {
				case "item_name":
					return itemLink(value, data?.item_code);
				case "custom_size":
				case "warehouse":
				case "stock_uom":
					return escape(value ?? "");
				case "selling_price":
					if (data?.selling_price == null) return "";
			}
			return defaultFormatter(value, row, column, data);
		},
	};
})();
