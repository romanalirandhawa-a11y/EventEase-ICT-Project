document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));

  const notFound = document.getElementById("event-not-found");
  const detail = document.getElementById("event-detail");

  if (!id || !Number.isFinite(id)) {
    if (notFound) notFound.style.display = "block";
    if (detail) detail.style.display = "none";
    document.title = "Event not found | EventEase";
    return;
  }

  const event = events.find((e) => e.id === id);

  if (!event) {
    if (notFound) notFound.style.display = "block";
    if (detail) detail.style.display = "none";
    document.title = "Event not found | EventEase";
    return;
  }

  if (notFound) notFound.style.display = "none";
  if (detail) detail.style.display = "block";

  document.title = `${event.title} | EventEase`;

  const bannerImg = document.getElementById("detail-banner-img");
  if (bannerImg) {
    bannerImg.style.display = "block";
    if (bannerImg.parentElement) bannerImg.parentElement.style.background = "";
    setSrc("detail-banner-img", getEventImage(event));
    bannerImg.alt = event.title;
    bannerImg.onerror = function () {
      bannerImg.onerror = null;
      bannerImg.src = "images/hero.jpg";
      bannerImg.style.display = "block";
      if (bannerImg.parentElement) bannerImg.parentElement.style.background = "";
    };
  }

  setText("detail-category", event.category);
  setText("detail-title", event.title);
  setText("detail-description", event.description);
  setText("detail-date-chip", event.date);
  setText("detail-time-chip", event.time);
  setText("detail-location-chip", event.location);
  setText("detail-date", event.date);
  setText("detail-time", event.time);
  setText("detail-location", event.location);

  const bookBtn = document.getElementById("book-btn");
  if (bookBtn) bookBtn.href = `book.html?id=${event.id}`;

  const ticketGrid = document.getElementById("ticket-grid");
  if (ticketGrid) {
    ticketGrid.innerHTML = ticketTypes.map((type) => {
      const price = event.price * type.multiplier;
      return `
        <div class="ticket-card">
          <h3>${type.name}</h3>
          <p>${type.perks}</p>
          <p class="price">${formatPKR(price)}</p>
        </div>
      `;
    }).join("");
  }

  const relatedGrid = document.getElementById("related-events");
  const related = events.filter((e) => e.category === event.category && e.id !== event.id).slice(0, 2);

  // Live Seat Tracker
  const seatTracker = document.getElementById("event-seat-tracker");
  const seatCountText = document.getElementById("seat-count-text");
  const seatProgressFill = document.getElementById("seat-progress-fill");
  const TOTAL_SEATS = 50;

  function updateSeatTracker() {
    const bookings = getBookings ? getBookings() : (() => {
      try { return JSON.parse(localStorage.getItem("eventease_bookings") || "[]"); } catch { return []; }
    })();
    const bookedQty = bookings
      .filter((b) => b.eventId === event.id && b.status === "Confirmed")
      .reduce((sum, b) => sum + (b.quantity || 0), 0);
    const seatsLeft = Math.max(0, TOTAL_SEATS - bookedQty);
    const pct = Math.round((seatsLeft / TOTAL_SEATS) * 100);
    if (seatTracker) seatTracker.style.display = "block";
    if (seatCountText) seatCountText.textContent = `${seatsLeft} / ${TOTAL_SEATS}`;
    if (seatProgressFill) seatProgressFill.style.width = `${pct}%`;
    if (seatProgressFill) seatProgressFill.style.background = seatsLeft < 10 ? "linear-gradient(90deg, #ef4444, #f87171)" : "linear-gradient(90deg, #0d9488, #14b8a6)";
    if (seatsLeft <= 5 && typeof window.showToast === "function") {
      window.showToast(`Only ${seatsLeft} seats left for ${event.title}!`, "error");
    }
  }

  updateSeatTracker();

  window.addEventListener("storage", () => updateSeatTracker());

  if (related.length === 0) {
    if (relatedGrid && relatedGrid.parentElement) relatedGrid.parentElement.style.display = "none";
    return;
  }

  if (relatedGrid) {
    relatedGrid.innerHTML = related.map(renderEventCard).join("");
  }
});
