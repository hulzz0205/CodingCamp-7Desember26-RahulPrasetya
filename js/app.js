const STORAGE_KEY = "sefc_transactions_v1";

const form = document.getElementById("transaction-form");
const nameInput = document.getElementById("item-name");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const listEl = document.getElementById("transaction-list");
const balanceEl = document.getElementById("total-balance");
const chartCanvas = document.getElementById("category-chart");

let transactions = loadTransactions();
let chartInstance = null;

function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function formatMoney(num) {
  return `$${Number(num).toFixed(2)}`;
}

function renderBalance() {
  const total = transactions.reduce((sum, item) => sum + Number(item.amount), 0);
  balanceEl.textContent = formatMoney(total);
}

function renderList() {
  listEl.innerHTML = "";
  transactions.forEach((tx) => {
    const li = document.createElement("li");
    li.className = "transaction-item";
    li.innerHTML = `
      <div>
        <strong>${escapeHtml(tx.name)}</strong>
        <div style="font-size: 0.85rem; color: #6b7280;">${formatMoney(tx.amount)} • ${escapeHtml(tx.category)}</div>
      </div>
      <button class="delete-btn" data-id="${tx.id}" aria-label="Delete">Delete</button>
    `;
    listEl.appendChild(li);
  });
}

function renderChart() {
  const totalsByCategory = {};
  transactions.forEach((tx) => {
    totalsByCategory[tx.category] = (totalsByCategory[tx.category] || 0) + Number(tx.amount);
  });

  const labels = Object.keys(totalsByCategory);
  const data = Object.values(totalsByCategory);

  if (chartInstance) {
    chartInstance.destroy();
  }

  chartInstance = new Chart(chartCanvas, {
    type: "pie",
    data: {
      labels,
      datasets: [{
        data
      }]
    },
    options: {
      responsive: true
    }
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function updateUI() {
  saveTransactions();
  renderBalance();
  renderList();
  renderChart();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (!name || Number.isNaN(amount)) return;

  transactions.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    name,
    amount,
    category
  });

  form.reset();
  updateUI();
});

listEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".delete-btn");
  if (!btn) return;
  const id = btn.getAttribute("data-id");
  transactions = transactions.filter((tx) => tx.id !== id);
  updateUI();
});

updateUI();