const chart = document.querySelector("#hero-chart");
const values = [11, 15, 14, 20, 18, 23, 22, 26, 21, 30, 29, 35, 33, 38];

function drawRevenueChart() {
  const { width, height } = chart.getBoundingClientRect();
  if (!width || !height) return;

  const density = window.devicePixelRatio || 1;
  chart.width = Math.round(width * density);
  chart.height = Math.round(height * density);
  const ctx = chart.getContext("2d");
  ctx.scale(density, density);

  const inset = 6;
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#ad89d440";
  for (let row = 0; row < 4; row++) {
    const y = inset + (height - inset * 2) * row / 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  const points = values.map((value, index) => ({
    x: inset + (width - inset * 2) * index / (values.length - 1),
    y: inset + (height - inset * 2) * (40 - value) / 30,
  }));
  const first = points[0];
  const last = points.at(-1);
  const line = new Path2D();
  line.moveTo(first.x, first.y);
  for (let index = 1; index < points.length; index++) {
    const previous = points[index - 1];
    const current = points[index];
    const middle = (previous.x + current.x) / 2;
    line.bezierCurveTo(middle, previous.y, middle, current.y, current.x, current.y);
  }
  const area = new Path2D(line);
  area.lineTo(last.x, height);
  area.lineTo(first.x, height);
  area.closePath();
  const fill = ctx.createLinearGradient(0, 0, 0, height);
  fill.addColorStop(0, "#a951f975");
  fill.addColorStop(1, "#a951f900");
  ctx.fillStyle = fill;
  ctx.fill(area);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "#cb8bff";
  ctx.stroke(line);
  ctx.beginPath();
  ctx.arc(last.x, last.y, 3.5, 0, 2 * Math.PI);
  ctx.fillStyle = "#e9bfff";
  ctx.fill();
}

new ResizeObserver(drawRevenueChart).observe(chart);

const scenarios = {
  sales: {
    question: "Which channels bring in the most revenue?",
    answer: "In-store sales lead this month. Compare orders through your own app with sales through third-party delivery platforms to see how much revenue comes from each.",
    metric: "Revenue by channel",
    bars: [["In Store", "$58.4k", 90], ["App Sales", "$34.2k", 53], ["Catering", "$13.6k", 21], ["3P Platforms", "$22.2k", 34]],
  },
  operations: {
    question: "How does freight change ingredient costs by region?",
    answer: "In this example, the same ingredient arrives at coastal ports by container and is trucked to each location. Longer inland routes add freight costs. Central pays $5.90 more per case than West, adding $590 to ingredient costs for every 100 cases used.",
    metric: "Landed ingredient cost per case",
    bars: [["West", "$42.50", 85], ["East", "$43.25", 86.5], ["Central", "$48.40", 96.8], ["South", "$46.10", 92.2]],
  },
  finance: {
    question: "Which category has the lowest margin?",
    answer: "Sides have the lowest gross margin in this sample. Check ingredient and packaging costs, portion sizes, and menu prices to see what’s driving the gap.",
    metric: "Gross margin by category",
    bars: [["Drinks", "48%", 96], ["Bowls", "39%", 78], ["Sides", "27%", 54]],
  },
};

const tabs = [...document.querySelectorAll('[role="tab"]')];
const panel = document.querySelector("#scenario");
const question = document.querySelector("#scenario-question");
const answer = document.querySelector("#scenario-answer");
const metric = document.querySelector("#scenario-metric");
const bars = document.querySelector("#scenario-bars");

function activate(tab) {
  const scenario = scenarios[tab.dataset.scenario];
  for (const item of tabs) {
    item.setAttribute("aria-selected", String(item === tab));
    item.tabIndex = item === tab ? 0 : -1;
  }
  panel.setAttribute("aria-labelledby", tab.id);
  question.textContent = scenario.question;
  answer.textContent = scenario.answer;
  metric.textContent = scenario.metric;
  bars.replaceChildren(...scenario.bars.map(([label, value, percentage]) => {
    const row = document.createElement("div");
    const name = document.createElement("span");
    const track = document.createElement("div");
    const fill = document.createElement("i");
    const amount = document.createElement("strong");

    row.className = "bar-row";
    name.textContent = label;
    track.className = "bar-track";
    track.setAttribute("aria-hidden", "true");
    fill.style.setProperty("--size", percentage + "%");
    track.append(fill);
    amount.textContent = value;
    row.append(name, track, amount);
    return row;
  }));
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activate(tab));
  tab.addEventListener("keydown", (event) => {
    const targets = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    const target = tabs[targets[event.key]];
    activate(target);
    target.focus();
  });
});
