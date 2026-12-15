document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("featured-events");
  const statEl = document.getElementById("stat-events");

  if (statEl) {
    statEl.textContent = events.length;
  }

  if (!container) return;

  const featured = events.slice(0, 3);

  container.innerHTML = featured.map(renderEventCard).join("");

  const searchForm = document.getElementById("hero-search-form");
  const searchInput = document.getElementById("hero-search-input");
  const categorySelect = document.getElementById("hero-category-select");

  if (searchForm && searchInput && categorySelect) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = searchInput.value.trim();
      const category = categorySelect.value;
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (category) params.set("category", category);
      window.location.href = `events.html?${params.toString()}`;
    });
  }
});
