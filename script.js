const serviceList = document.querySelector("#service-list");
const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const sortSelect = document.querySelector("#sort-select");
const savedOnly = document.querySelector("#saved-only");
const countSummary = document.querySelector("#count-summary");
const averageSummary = document.querySelector("#average-summary");
const categorySummary = document.querySelector("#category-summary");
const emptyMessage = document.querySelector("#empty-message");
const loadError = document.querySelector("#load-error");
const reportForm = document.querySelector("#report-form");
const themeToggle = document.querySelector("#theme-toggle");

let services = [];
let savedIds = JSON.parse(localStorage.getItem("wastewise-favourites")) || [];
let submittedServices = JSON.parse(localStorage.getItem("wastewise-submissions")) || [];

const allServices = () => [...services, ...submittedServices];

const safeText = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
}[character]));

const renderCards = (records) => {
  serviceList.innerHTML = records.map((record) => {
    const saved = savedIds.includes(record.id);
    const fee = record.monthlyFee === null || record.monthlyFee === ""
      ? "Not collected" : `Rs. ${Number(record.monthlyFee).toLocaleString("en-IN")}`;
    const days = record.collectionDays?.length ? record.collectionDays.join(", ") : "Not collected";
    return `
      <article class="service-card" data-id="${safeText(record.id)}">
        <div class="card-top">
          <span class="category-pill">${safeText(record.category)}</span>
          <button class="favorite-button" type="button" data-action="favorite"
            aria-label="${saved ? "Remove from" : "Add to"} favourites" aria-pressed="${saved}">${saved ? "★" : "☆"}</button>
        </div>
        <h3>${safeText(record.name)}</h3>
        <p class="card-location">⌖ ${safeText(record.tole)}, Ward ${safeText(record.ward)}</p>
        <div class="card-details">
          <div class="detail-row"><span>Collection days</span><strong>${safeText(days)}</strong></div>
          <div class="detail-row"><span>Collection time</span><strong>${safeText(record.collectionTime || "Not collected")}</strong></div>
          <div class="detail-row"><span>Monthly fee</span><strong>${fee}</strong></div>
          <div class="detail-row"><span>Status</span><strong>${safeText(record.status)}</strong></div>
        </div>
        <p class="card-note">${record.isTemplate ? "Template — replace with verified field data" : `Last checked: ${safeText(record.lastChecked)}`}</p>
        <div class="card-actions"><button class="text-button" type="button" data-action="update">Edit / update</button></div>
      </article>`;
  }).join("");
};

const updateSummary = (records) => {
  const verifiedFees = records.map((record) => Number(record.monthlyFee))
    .filter((fee) => Number.isFinite(fee) && fee >= 0);
  const totalFee = verifiedFees.reduce((total, fee) => total + fee, 0);
  const averageFee = verifiedFees.length ? Math.round(totalFee / verifiedFees.length) : null;
  const uniqueCategories = [...new Set(records.map((record) => record.category))];
  countSummary.textContent = records.length;
  averageSummary.textContent = averageFee === null ? "Not available" : `Rs. ${averageFee.toLocaleString("en-IN")}`;
  categorySummary.textContent = uniqueCategories.length;
};

const applyFilters = () => {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let filtered = allServices().filter((record) => {
    const text = `${record.name} ${record.tole} ${record.category} ${(record.collectionDays || []).join(" ")}`.toLowerCase();
    const matchesSearch = text.includes(term);
    const matchesCategory = category === "all" || record.category === category;
    const matchesSaved = !savedOnly.checked || savedIds.includes(record.id);
    return matchesSearch && matchesCategory && matchesSaved;
  });

  filtered.sort((a, b) => {
    const feeA = a.monthlyFee === null ? Number.POSITIVE_INFINITY : Number(a.monthlyFee);
    const feeB = b.monthlyFee === null ? Number.POSITIVE_INFINITY : Number(b.monthlyFee);
    return sortSelect.value === "low" ? feeA - feeB : feeB - feeA;
  });

  renderCards(filtered);
  updateSummary(filtered);
  emptyMessage.hidden = filtered.length !== 0;
};

const saveFavourites = () => localStorage.setItem("wastewise-favourites", JSON.stringify(savedIds));
const saveSubmissions = () => localStorage.setItem("wastewise-submissions", JSON.stringify(submittedServices));

serviceList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.closest(".service-card").dataset.id);
  const action = button.dataset.action;

  if (action === "favorite") {
    savedIds = savedIds.includes(id) ? savedIds.filter((savedId) => savedId !== id) : [...savedIds, id];
    saveFavourites();
    applyFilters();
  }

  if (action === "update") {
    const record = allServices().find((item) => Number(item.id) === id);
    if (record) fillForm(record);
  }
});

const fillForm = (record) => {
  document.querySelector("#record-name").value = record.name.startsWith("FIELD RECORD") ? "" : record.name;
  document.querySelector("#record-tole").value = record.tole;
  document.querySelector("#record-category").value = record.category === "Not verified" ? "" : record.category;
  document.querySelector("#record-days").value = (record.collectionDays || []).join(", ");
  document.querySelector("#record-time").value = record.collectionTime === "Not collected" ? "" : record.collectionTime;
  document.querySelector("#record-fee").value = record.monthlyFee ?? "";
  document.querySelector("#record-status").value = record.status === "Needs verification" ? "" : record.status;
  document.querySelector("#record-date").value = record.lastChecked || "";
  document.querySelector("#record-notes").value = record.sourceNote || "";
  reportForm.dataset.editId = record.id;
  document.querySelector("#report").scrollIntoView({behavior:"smooth"});
};

const showError = (field, message) => { document.querySelector(`#${field}-error`).textContent = message; };
const clearErrors = () => document.querySelectorAll(".field-error").forEach((field) => field.textContent = "");

reportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  document.querySelector("#form-message").hidden = true;

  const name = document.querySelector("#record-name").value.trim();
  const tole = document.querySelector("#record-tole").value.trim();
  const category = document.querySelector("#record-category").value;
  const days = document.querySelector("#record-days").value.trim();
  const time = document.querySelector("#record-time").value.trim();
  const feeText = document.querySelector("#record-fee").value;
  const status = document.querySelector("#record-status").value;
  const date = document.querySelector("#record-date").value;
  const notes = document.querySelector("#record-notes").value.trim();
  let valid = true;

  if (name.length < 3) { showError("name", "Enter at least 3 characters."); valid = false; }
  if (!tole) { showError("tole", "Enter the locality or tole."); valid = false; }
  if (!category) { showError("category", "Choose a category."); valid = false; }
  if (!days) { showError("days", "Enter collection days."); valid = false; }
  if (!time) { showError("time", "Enter collection time."); valid = false; }
  if (feeText === "" || Number(feeText) < 0) { showError("fee", "Enter a fee of zero or more."); valid = false; }
  if (!status) { showError("status", "Choose a service status."); valid = false; }
  if (!date) { showError("date", "Choose the date checked."); valid = false; }
  if (!valid) return;

  const editId = Number(reportForm.dataset.editId);
  const record = {
    id: editId || Date.now(), name, tole, ward: 34, category,
    collectionDays: days.split(",").map((day) => day.trim()).filter(Boolean),
    collectionTime: time, monthlyFee: Number(feeText), status,
    lastChecked: date, sourceNote: notes, isTemplate: false
  };

  if (editId) {
    const isUserRecord = submittedServices.some((item) => Number(item.id) === editId);
    if (isUserRecord) {
      submittedServices = submittedServices.map((item) => Number(item.id) === editId ? record : item);
      saveSubmissions();
    } else {
      services = services.map((item) => Number(item.id) === editId ? record : item);
    }
    delete reportForm.dataset.editId;
  } else {
    submittedServices = [...submittedServices, record];
    saveSubmissions();
  }
  reportForm.reset();
  const message = document.querySelector("#form-message");
  message.textContent = "Record saved in this browser. It is not uploaded to a shared server.";
  message.hidden = false;
  applyFilters();
});

reportForm.addEventListener("reset", () => {
  delete reportForm.dataset.editId;
  clearErrors();
});

[searchInput, categoryFilter, sortSelect, savedOnly].forEach((control) => {
  control.addEventListener("input", applyFilters);
  control.addEventListener("change", applyFilters);
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  localStorage.setItem("wastewise-theme", dark ? "dark" : "light");
  themeToggle.textContent = dark ? "☀ Light mode" : "☾ Dark mode";
});

const loadData = async () => {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    services = await response.json();
    if (!Array.isArray(services)) throw new Error("data.json must contain an array.");
    applyFilters();
  } catch (error) {
    console.error("Unable to load directory:", error);
    loadError.hidden = false;
  }
};

if (localStorage.getItem("wastewise-theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀ Light mode";
}
loadData();
