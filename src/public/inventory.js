const itemSelect = document.querySelector("#inventory-item");
const componentLabel = document.querySelector("#inventory-component-label");
const costLabel = document.querySelector("#inventory-cost-label");
const totalLabel = document.querySelector("#inventory-total-label");
const totalCost = document.querySelector("#inventory-total-cost");
const inventoryNote = document.querySelector("#inventory-note");
const inventoryRows = document.querySelector("#inventory-rows");
const inventoryAnnouncement = document.querySelector("#inventory-announcement");

const inventoryExamples = {
  salmon: {
    componentLabel: "Ingredient",
    unit: "bowl",
    totalLabel: "Ingredient COGS per bowl",
    note: "Ingredient costs for one bowl. Labor and overhead are excluded.",
    costs: [["Rice", 60], ["Salmon", 410], ["Sauce", 40], ["Other (toppings)", 60]],
  },
  boba: {
    componentLabel: "Ingredient or packaging",
    unit: "drink",
    totalLabel: "Ingredient and packaging COGS per drink",
    note: "Ingredients and packaging for one drink. Labor and overhead are excluded.",
    costs: [["Tea", 35], ["Milk", 60], ["Boba", 50], ["Packaging (cup and straw)", 40]],
  },
  manicure: {
    componentLabel: "Supply",
    unit: "service",
    totalLabel: "Direct supplies cost per service",
    note: "Consumables for one manicure. Technician labor and overhead are excluded.",
    costs: [["Base coat, polish and top coat", 72], ["Polish remover and cotton pads", 25], ["Nail prep and cuticle supplies", 50], ["Disposable file and buffer", 88]],
  },
};

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function updateInventory(announce = false) {
  const example = inventoryExamples[itemSelect.value];
  const total = example.costs.reduce((sum, [, cents]) => sum + cents, 0);
  const formattedTotal = usd.format(total / 100);
  componentLabel.textContent = example.componentLabel;
  costLabel.textContent = "Cost per " + example.unit;
  totalLabel.textContent = example.totalLabel;
  totalCost.textContent = formattedTotal;
  inventoryNote.textContent = example.note;
  inventoryRows.replaceChildren(...example.costs.map(([name, cents]) => {
    const row = document.createElement("tr");
    const label = document.createElement("th");
    label.scope = "row";
    label.textContent = name;
    const amount = document.createElement("td");
    amount.textContent = usd.format(cents / 100);
    row.append(label, amount);
    return row;
  }));
  if (announce) {
    inventoryAnnouncement.textContent = [
      itemSelect.selectedOptions[0].textContent,
      example.totalLabel,
      formattedTotal,
    ].join(". ");
  }
}

updateInventory();
itemSelect.addEventListener("change", () => updateInventory(true));
itemSelect.disabled = false;
