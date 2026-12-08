const map = L.map("map", {
  center: [33.7268, 73.0988],
  zoom: 15,
  zoomControl: true
});

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const listElement = document.getElementById("departmentList");
const searchInput = document.getElementById("searchInput");
const searchCount = document.getElementById("searchCount");
const resultLabel = document.getElementById("resultLabel");
const visibleCount = document.getElementById("visibleCount");
const toast = document.getElementById("toast");
let departments = [];
let markers = new Map();
let activeFilter = "All";

const buildingIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 21V5l7-3 7 3v16M9 21v-5h6v5M9 8h1M14 8h1M9 12h1M14 12h1"/>
  </svg>`;

function markerIcon() {
  return L.divIcon({
    className: "department-marker",
    html: buildingIcon,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -18]
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function matchesFilter(department) {
  if (activeFilter === "All") return true;
  return `${department.category} ${department.name}`.toLowerCase().includes(activeFilter.toLowerCase());
}

function filteredDepartments() {
  const query = searchInput.value.trim().toLowerCase();
  return departments.filter((department) => {
    const searchable = `${department.name} ${department.category} ${department.address}`.toLowerCase();
    return matchesFilter(department) && (!query || searchable.includes(query));
  });
}

function popupContent(department) {
  const safeWebsite = department.website || "#";
  return `
    <p class="popup-name">${department.name}</p>
    <span class="popup-category">${department.category}</span>
    <p class="popup-address">${department.address}${department.phone ? `<br><strong>Tel:</strong> ${department.phone}` : ""}</p>
    ${department.description ? `<p class="popup-address">${department.description}</p>` : ""}
    <a class="popup-link" href="${safeWebsite}" target="_blank" rel="noopener">Visit official website →</a>`;
}

function clearMarkers() {
  markers.forEach((marker) => marker.remove());
  markers.clear();
}

function renderList() {
  const visible = filteredDepartments();
  listElement.innerHTML = "";
  clearMarkers();

  visible.forEach((department) => {
    const marker = L.marker([department.latitude, department.longitude], {
      icon: markerIcon(),
      title: department.name
    }).addTo(map);
    marker.bindPopup(popupContent(department), { maxWidth: 280 });
    markers.set(department.id, marker);

    const card = document.createElement("button");
    card.className = "department-card";
    card.type = "button";
    card.dataset.id = department.id;
    card.innerHTML = `
      <span class="card-icon">${buildingIcon}</span>
      <span>
        <strong>${department.name}</strong>
        <span>${department.address}</span>
        <small>${department.category}</small>
      </span>`;
    card.addEventListener("click", () => selectDepartment(department));
    listElement.appendChild(card);
  });

  const count = visible.length;
  searchCount.textContent = count;
  resultLabel.textContent = `${count} location${count === 1 ? "" : "s"}`;
  visibleCount.textContent = `${count} location${count === 1 ? "" : "s"}`;
}

function selectDepartment(department) {
  document.querySelectorAll(".department-card").forEach((card) => {
    card.classList.toggle("active", Number(card.dataset.id) === Number(department.id));
  });
  const marker = markers.get(department.id);
  if (marker) {
    map.flyTo([department.latitude, department.longitude], 17, { duration: 0.8 });
    marker.openPopup();
  }
}

async function loadDepartments() {
  try {
    const response = await fetch("/api/departments");
    if (!response.ok) throw new Error("API request failed");
    departments = await response.json();
  } catch (error) {
    showToast("Could not load department data");
    departments = [];
  }
  renderList();
}

searchInput.addEventListener("input", renderList);

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderList();
  });
});

document.getElementById("resetButton").addEventListener("click", () => {
  searchInput.value = "";
  activeFilter = "All";
  document.querySelectorAll(".filter").forEach((item) => item.classList.toggle("active", item.dataset.filter === "All"));
  map.flyTo([33.7268, 73.0988], 15, { duration: 0.8 });
  renderList();
});

document.getElementById("locateButton").addEventListener("click", () => {
  map.locate({ setView: true, maxZoom: 16 });
});

map.on("locationfound", (event) => {
  L.circle(event.latlng, { radius: event.accuracy / 2, color: "#176b87", fillOpacity: 0.12 }).addTo(map);
  showToast("Your location has been found");
});

map.on("locationerror", () => showToast("Location permission unavailable"));

loadDepartments();
