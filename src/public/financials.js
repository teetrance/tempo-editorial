const financialData = [
  // Month, sales, COGS, labor, and other operating costs, in thousands of dollars.
  ["January", 106, 33, 29, 22],
  ["February", 103, 32, 29, 22],
  ["March", 114, 35, 30, 23],
  ["April", 117, 36, 31, 23],
  ["May", 122, 38, 32, 23],
  ["June", 128, 40, 34, 24],
  ["July", 134, 43, 36, 25],
  ["August", 130, 42, 35, 24],
  ["September", 121, 38, 33, 24],
  ["October", 126, 39, 34, 24],
  ["November", 139, 43, 36, 25],
  ["December", 154, 48, 39, 26],
].map(([month, sales, cogs, labor, other]) => ({
  month, sales, cogs, labor, other,
  profit: sales - cogs - labor - other,
}));

const financialMetrics = [
  ["sales", "Sales"],
  ["cogs", "COGS"],
  ["labor", "Labor"],
  ["other", "Other operating costs"],
  ["profit", "Operating profit"],
];
const chartLimit = 160;
const dollarFormatter = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
});
const percentFormatter = new Intl.NumberFormat("en-US", {
  style: "percent", maximumFractionDigits: 1,
});
const financialDollars = (thousands) => dollarFormatter.format(thousands * 1000);
const yearTotals = document.querySelector("#year-totals");
const monthTotals = document.querySelector("#month-totals");
const monthLabel = document.querySelector("#financials-month-label");
const monthMargin = document.querySelector("#financials-margin");
const financialColumns = document.querySelector("#financials-columns");

function showFinancialTotals(target, totals, showLegend = false) {
  target.replaceChildren(...financialMetrics.map(([key, label]) => {
    const entry = document.createElement("div");
    const title = document.createElement("dt");
    const amount = document.createElement("dd");
    if (showLegend && key !== "sales") {
      const swatch = document.createElement("span");
      swatch.className = "financials-swatch financials-color-" + key;
      swatch.setAttribute("aria-hidden", "true");
      title.append(swatch);
    }
    title.append(label);
    amount.textContent = financialDollars(totals[key]);
    entry.append(title, amount);
    return entry;
  }));
}

const annualFinancials = Object.fromEntries(financialMetrics.map(([key]) => [
  key, financialData.reduce((sum, month) => sum + month[key], 0),
]));
showFinancialTotals(yearTotals, annualFinancials, true);

function selectFinancialMonth(period, selectedColumn) {
  financialColumns.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
  selectedColumn.setAttribute("aria-pressed", "true");
  monthLabel.textContent = period.month + " breakdown";
  monthMargin.textContent = percentFormatter.format(period.profit / period.sales) + " operating margin";
  showFinancialTotals(monthTotals, period);
}

const columns = financialData.map((period) => {
  const column = document.createElement("button");
  column.type = "button";
  column.className = "financials-column";
  column.setAttribute("aria-pressed", "false");
  column.setAttribute("aria-label", period.month + ", " + financialDollars(period.sales) + " in sales");
  column.setAttribute("aria-controls", "financials-month");

  const track = document.createElement("span");
  track.className = "financials-track";
  track.setAttribute("aria-hidden", "true");
  for (const [key] of financialMetrics.slice(1)) {
    const stripe = document.createElement("span");
    stripe.className = "financials-color-" + key;
    stripe.style.height = (period[key] / chartLimit * 100) + "%";
    track.append(stripe);
  }

  const tick = document.createElement("span");
  tick.className = "financials-tick";
  tick.textContent = period.month.slice(0, 3);
  column.append(track, tick);
  column.addEventListener("click", () => selectFinancialMonth(period, column));
  return column;
});

financialColumns.append(...columns);
selectFinancialMonth(financialData[0], columns[0]);
financialColumns.closest(".financials-chart").hidden = false;
document.querySelector("#financials-month").hidden = false;
