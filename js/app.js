<<<<<<< HEAD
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
=======
/* ============================================================
   Expense & Budget Visualizer - Vanilla JS
   Data disimpan di Local Storage browser (tanpa backend).
   ============================================================ */

"use strict";

/* ---------- Konstanta ---------- */
const STORAGE_KEY = "ebv.transactions";
const LIMIT_KEY = "ebv.limit";
const THEME_KEY = "ebv.theme";

const CATEGORIES = ["Food", "Transport", "Fun"];
const CATEGORY_COLORS = {
  Food: "#f59e0b",
  Transport: "#3b82f6",
  Fun: "#8b5cf6"
};

/* ---------- Elemen DOM ---------- */
const els = {
  themeToggle: document.getElementById("themeToggle"),
  themeIcon: document.getElementById("themeIcon"),
  balanceCard: document.getElementById("balanceCard"),
  totalBalance: document.getElementById("totalBalance"),
  balanceHint: document.getElementById("balanceHint"),
  limitForm: document.getElementById("limitForm"),
  limitInput: document.getElementById("limitInput"),
  limitStatus: document.getElementById("limitStatus"),
  form: document.getElementById("transactionForm"),
  itemName: document.getElementById("itemName"),
  itemAmount: document.getElementById("itemAmount"),
  itemCategory: document.getElementById("itemCategory"),
  formError: document.getElementById("formError"),
  sortSelect: document.getElementById("sortSelect"),
  transactionList: document.getElementById("transactionList"),
  emptyNote: document.getElementById("emptyNote"),
  chartCanvas: document.getElementById("expenseChart")
};

/* ---------- State ---------- */
let transactions = [];
let spendingLimit = 0;
let chart = null;
let currentSort = "newest";

/* ---------- Util ---------- */
function formatRupiah(value) {
  return "Rp " + Number(value).toLocaleString("id-ID");
>>>>>>> 72f0401 (Build Expense & Budget Visualizer with 3 optional challenges)
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

<<<<<<< HEAD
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
=======
function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    transactions = Array.isArray(parsed) ? parsed : [];
  } catch {
    transactions = [];
  }
}

function loadLimit() {
  const raw = localStorage.getItem(LIMIT_KEY);
  const parsed = raw === null ? 0 : Number(raw);
  spendingLimit = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

/* ---------- Tema (Optional Challenge 2) ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  els.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));
}

/* ---------- Saldo & limit (Optional Challenge 3) ---------- */
function totalSpent() {
  return transactions.reduce((sum, t) => sum + t.amount, 0);
}

function renderBalance() {
  const total = totalSpent();
  const overLimit = spendingLimit > 0 && total > spendingLimit;

  els.totalBalance.textContent = formatRupiah(total);
  els.balanceCard.classList.toggle("over-limit", overLimit);

  if (transactions.length === 0) {
    els.balanceHint.textContent = "Belum ada transaksi.";
  } else if (spendingLimit > 0) {
    const remaining = spendingLimit - total;
    els.balanceHint.textContent = overLimit
      ? "Melebihi batas " + formatRupiah(spendingLimit) + " sebesar " + formatRupiah(total - spendingLimit) + "."
      : "Sisa batas: " + formatRupiah(remaining) + " dari " + formatRupiah(spendingLimit) + ".";
  } else {
    els.balanceHint.textContent = transactions.length + " transaksi tercatat.";
  }

  renderLimitStatus(total, overLimit);
}

function renderLimitStatus(total, overLimit) {
  if (spendingLimit <= 0) {
    els.limitStatus.textContent = "Limit belum ditetapkan.";
    els.limitStatus.classList.remove("over");
    return;
  }
  const percent = Math.round((total / spendingLimit) * 100);
  els.limitStatus.textContent = overLimit
    ? "Pengeluaran " + percent + "% dari limit. Melebihi batas!"
    : "Pengeluaran " + percent + "% dari limit " + formatRupiah(spendingLimit) + ".";
  els.limitStatus.classList.toggle("over", overLimit);
}

/* ---------- Daftar transaksi + sorting (Optional Challenge 1) ---------- */
function sortedTransactions() {
  const items = transactions.slice();
  switch (currentSort) {
    case "amount-desc":
      items.sort((a, b) => b.amount - a.amount);
      break;
    case "amount-asc":
      items.sort((a, b) => a.amount - b.amount);
      break;
    case "category":
      items.sort((a, b) => a.category.localeCompare(b.category) || b.amount - a.amount);
      break;
    default: // "newest"
      items.sort((a, b) => b.id - a.id);
  }
  return items;
}

function renderList() {
  els.transactionList.innerHTML = "";
  const hasItems = transactions.length > 0;
  els.emptyNote.hidden = hasItems;

  sortedTransactions().forEach((tx) => {
    const li = document.createElement("li");
    li.className = "transaction-item";
    li.dataset.id = tx.id;

    // Highlight item ketika total pengeluaran melebihi limit.
    const overLimit = spendingLimit > 0 && totalSpent() > spendingLimit;
    if (overLimit) li.classList.add("over-limit");

    const info = document.createElement("div");
    info.className = "transaction-info";

    const name = document.createElement("p");
    name.className = "transaction-name";
    name.textContent = tx.name;

    const meta = document.createElement("p");
    meta.className = "transaction-meta";
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = tx.category;
    meta.appendChild(badge);

    const dateNode = document.createTextNode(
      " · " + new Date(tx.date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })
    );
    meta.appendChild(dateNode);

    info.appendChild(name);
    info.appendChild(meta);

    const amount = document.createElement("span");
    amount.className = "transaction-amount" + (overLimit ? " over-limit" : "");
    amount.textContent = "-" + formatRupiah(tx.amount);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.setAttribute("aria-label", "Hapus transaksi " + tx.name);
    deleteBtn.addEventListener("click", () => deleteTransaction(tx.id));

    li.appendChild(info);
    li.appendChild(amount);
    li.appendChild(deleteBtn);
    els.transactionList.appendChild(li);
  });
}

/* ---------- Chart ---------- */
function categoryTotals() {
  const totals = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));
  transactions.forEach((tx) => {
    if (totals[tx.category] !== undefined) totals[tx.category] += tx.amount;
  });
  return totals;
}

function renderChart() {
  const totals = categoryTotals();
  const labels = CATEGORIES.filter((c) => totals[c] > 0);
  const data = labels.map((c) => totals[c]);

  if (!els.chartCanvas || typeof Chart === "undefined") return;

  if (!chart) {
    chart = new Chart(els.chartCanvas, {
      type: "pie",
      data: {
        labels: labels.length ? labels : CATEGORIES,
        datasets: [{
          data: data.length ? data : [0, 0, 0],
          backgroundColor: (labels.length ? labels : CATEGORIES).map((c) => CATEGORY_COLORS[c]),
          borderWidth: 2,
          borderColor: getComputedStyle(document.documentElement).getPropertyValue("--surface").trim()
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { position: "bottom" },
          tooltip: {
            callbacks: {
              label: (ctx) => " " + ctx.label + ": " + formatRupiah(ctx.parsed)
            }
          }
        }
      }
    });
  } else {
    chart.data.labels = labels.length ? labels : CATEGORIES;
    chart.data.datasets[0].data = data.length ? data : [0, 0, 0];
    chart.data.datasets[0].backgroundColor = (labels.length ? labels : CATEGORIES).map((c) => CATEGORY_COLORS[c]);
    chart.update();
  }
}

/* ---------- Aksi ---------- */
function addTransaction(event) {
  event.preventDefault();

  const name = els.itemName.value.trim();
  const amountValue = Number(els.itemAmount.value);
  const category = els.itemCategory.value;

  const errors = [];
  if (!name) errors.push("Nama item wajib diisi.");
  if (!Number.isFinite(amountValue) || amountValue <= 0) errors.push("Nominal harus berupa angka lebih dari 0.");
  if (!category) errors.push("Kategori wajib dipilih.");

  if (errors.length > 0) {
    els.formError.textContent = errors.join(" ");
    els.formError.hidden = false;
    return;
  }

  els.formError.hidden = true;

  transactions.push({
    id: Date.now(),
    name: name,
    amount: Math.round(amountValue),
    category: category,
    date: new Date().toISOString()
  });

  saveTransactions();
  renderAll();

  els.form.reset();
  els.itemName.focus();
}

function deleteTransaction(id) {
  transactions = transactions.filter((tx) => tx.id !== id);
  saveTransactions();
  renderAll();
}

function saveLimit(event) {
  event.preventDefault();
  const value = Number(els.limitInput.value);
  spendingLimit = Number.isFinite(value) && value > 0 ? Math.round(value) : 0;
  localStorage.setItem(LIMIT_KEY, String(spendingLimit));
  if (spendingLimit > 0) els.limitInput.value = spendingLimit;
  renderAll();
}

function toggleTheme() {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

/* ---------- Render gabungan ---------- */
function renderAll() {
>>>>>>> 72f0401 (Build Expense & Budget Visualizer with 3 optional challenges)
  renderBalance();
  renderList();
  renderChart();
}

<<<<<<< HEAD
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
=======
/* ---------- Inisialisasi ---------- */
function init() {
  initTheme();
  loadTransactions();
  loadLimit();

  if (spendingLimit > 0) els.limitInput.value = spendingLimit;

  els.form.addEventListener("submit", addTransaction);
  els.limitForm.addEventListener("submit", saveLimit);
  els.themeToggle.addEventListener("click", toggleTheme);
  els.sortSelect.addEventListener("change", () => {
    currentSort = els.sortSelect.value;
    renderList();
  });

  renderAll();
}

document.addEventListener("DOMContentLoaded", init);
>>>>>>> 72f0401 (Build Expense & Budget Visualizer with 3 optional challenges)
