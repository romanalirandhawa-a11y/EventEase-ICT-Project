document.addEventListener("DOMContentLoaded", () => {
  const eventsGrid = document.getElementById("events-grid");
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const eventsCount = document.getElementById("events-count");
  const noEvents = document.getElementById("no-events");
  const categoryBtns = document.querySelectorAll(".category-btn");

  let currentCategory = "all";
  let searchTerm = "";
  let sortOption = "date";

  const params = new URLSearchParams(window.location.search);
  const urlCategory = params.get("category");
  if (urlCategory && ["concert", "workshop", "seminar", "university"].includes(urlCategory)) {
    currentCategory = urlCategory;
  }

  const urlSearch = params.get("q");
  if (urlSearch && searchInput) {
    searchTerm = urlSearch;
    searchInput.value = urlSearch;
  }

  function setActiveButton(category) {
    categoryBtns.forEach((btn) => {
      if (btn.dataset.category === category) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }

  setActiveButton(currentCategory);

  function parseEventDateTime(event) {
    const timePart = event.time.split(" ")[0];
    const [hours, minutes] = timePart.split(":").map(Number);
    const period = event.time.split(" ").pop();
    let h = hours;
    if (period === "PM" && h !== 12) h += 12;
    if (period === "AM" && h === 12) h = 0;
    const m = minutes !== undefined ? minutes : 0;
    return new Date(event.date + "T" + String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0"));
  }

  function filterAndSort() {
    let filtered = events.filter((event) => {
      const matchCategory = currentCategory === "all" || event.category === currentCategory;
      const term = searchTerm.toLowerCase();
      const matchSearch =
        event.title.toLowerCase().includes(term) ||
        event.location.toLowerCase().includes(term);
      return matchCategory && matchSearch;
    });

    filtered.sort((a, b) => {
      if (sortOption === "date") {
        return parseEventDateTime(a) - parseEventDateTime(b);
      }
      if (sortOption === "price-asc") {
        return a.price - b.price;
      }
      if (sortOption === "price-desc") {
        return b.price - a.price;
      }
      return 0;
    });

    return filtered;
  }

  function renderEvents() {
    const filtered = filterAndSort();

    eventsGrid.innerHTML = "";
    if (filtered.length === 0) {
      eventsGrid.style.display = "none";
      noEvents.style.display = "block";
      eventsCount.innerHTML = "Showing <strong>0</strong> events";
      return;
    }

    eventsGrid.style.display = "grid";
    noEvents.style.display = "none";

    eventsCount.innerHTML = `Showing <strong>${filtered.length}</strong> events`;

    eventsGrid.innerHTML = filtered.map(renderEventCard).join("");
  }

  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderEvents();
  });

  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCategory = btn.dataset.category;
      setActiveButton(currentCategory);
      renderEvents();
    });
  });

  sortSelect.addEventListener("change", (e) => {
    sortOption = e.target.value;
    renderEvents();
  });

  renderEvents();
});
