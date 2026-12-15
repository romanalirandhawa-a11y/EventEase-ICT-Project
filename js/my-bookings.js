document.addEventListener("DOMContentLoaded", () => {
  const listEl = document.getElementById("bookings-list");
  const emptyEl = document.getElementById("bookings-empty");
  const tabs = document.querySelectorAll(".filter-tab");
  const countEls = {
    active: document.getElementById("count-active"),
    cancelled: document.getElementById("count-cancelled"),
    all: document.getElementById("count-all")
  };

  let currentFilter = "Active";

  // Modals
  const detailsModal = document.getElementById("details-modal");
  const cancelModal = document.getElementById("cancel-modal");
  const detailsClose = document.getElementById("details-close");
  const cancelClose = document.getElementById("cancel-close");
  const detailsOk = document.getElementById("details-ok");
  const cancelNo = document.getElementById("cancel-no");
  const cancelYes = document.getElementById("cancel-yes");

  // Toast
  const toastEl = document.getElementById("toast");

  let pendingCancelId = null;

  function closeModal(modal) {
    modal.classList.remove("open");
  }

  function openModal(modal) {
    modal.classList.add("open");
  }

  function closeAllModals() {
    closeModal(detailsModal);
    closeModal(cancelModal);
    pendingCancelId = null;
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    setTimeout(() => {
      toastEl.classList.remove("show");
    }, 4000);
  }

  detailsClose.addEventListener("click", () => closeModal(detailsModal));
  cancelClose.addEventListener("click", () => closeModal(cancelModal));
  detailsOk.addEventListener("click", () => closeModal(detailsModal));
  cancelNo.addEventListener("click", () => closeModal(cancelModal));

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  detailsModal.addEventListener("click", (e) => {
    if (e.target === detailsModal) closeModal(detailsModal);
  });
  cancelModal.addEventListener("click", (e) => {
    if (e.target === cancelModal) closeModal(cancelModal);
  });

  function formatDate(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function getEventImage(eventId) {
    const event = events.find((e) => e.id === eventId);
    return event ? event.image : "images/hero.jpg";
  }

  function getBookingThumb(b) {
    const ev = events.find((e) => e.id === b.eventId);
    if (ev) {
      return `<img src="${getEventImage(ev)}" alt="${b.eventTitle}" width="400" height="250" loading="lazy" style="display:block;width:100%;height:100%;object-fit:cover;" onerror="this.onerror=null;this.src='images/hero.jpg';this.style.display='block';this.parentElement.style.background='';">`;
    }
    return `<div class="booking-thumb-placeholder"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><line x1="16" y1="21" x2="12" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg></div>`;
  }

  function render() {
    let bookings = getBookings().sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));

    const activeCount = bookings.filter((b) => b.status === "Confirmed").length;
    const cancelledCount = bookings.filter((b) => b.status === "Cancelled").length;

    countEls.active.textContent = activeCount;
    countEls.cancelled.textContent = cancelledCount;
    countEls.all.textContent = bookings.length;

    let filtered = bookings;
    if (currentFilter === "Active") filtered = bookings.filter((b) => b.status === "Confirmed");
    if (currentFilter === "Cancelled") filtered = bookings.filter((b) => b.status === "Cancelled");

    tabs.forEach((t) => {
      t.classList.toggle("active", t.dataset.filter === currentFilter);
    });

    if (filtered.length === 0) {
      listEl.style.display = "none";
      emptyEl.style.display = "block";

      let emptyHeading, emptyText, emptyButton;

      if (currentFilter === "Active") {
        emptyHeading = "No active bookings";
        emptyText = "You haven't booked any events yet. Start exploring!";
        emptyButton = `<a href="events.html" class="btn-primary">Browse Events</a>`;
      } else if (currentFilter === "Cancelled") {
        emptyHeading = "No cancelled bookings";
        emptyText = "You have not cancelled any bookings.";
        emptyButton = "";
      } else {
        emptyHeading = "No bookings yet";
        emptyText = "You haven't booked any events yet. Start exploring!";
        emptyButton = `<a href="events.html" class="btn-primary">Browse Events</a>`;
      }

      emptyEl.innerHTML = `
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><line x1="16" y1="21" x2="12" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </div>
        <h3>${emptyHeading}</h3>
        <p>${emptyText}</p>
        ${emptyButton}
      `;
      return;
    }

    listEl.style.display = "grid";
    emptyEl.style.display = "none";

    listEl.innerHTML = filtered.map((b) => {
      const isCancelled = b.status === "Cancelled";
      const statusClass = isCancelled ? "status-cancelled" : "status-confirmed";
      const preview = getRefundPreview(b);

      return `
        <article class="booking-card-new ${isCancelled ? 'cancelled' : ''}" data-id="${b.bookingId}">
          <div class="booking-thumb ${isCancelled ? 'cancelled-thumb' : ''}">
            ${getBookingThumb(b)}
          </div>
          <div class="booking-content">
            <h3 class="booking-title">${b.eventTitle}</h3>
            <div class="booking-detail-row">
              <span class="booking-label">Booking ID</span>
              <span class="booking-value monospace">${b.bookingId}</span>
            </div>
            <div class="booking-detail-row">
              <span class="booking-label">Date</span>
              <span class="booking-value">${formatDate(b.date)}</span>
            </div>
            <div class="booking-detail-row">
              <span class="booking-label">Location</span>
              <span class="booking-value">${b.location}</span>
            </div>
            <div class="booking-detail-row">
              <span class="booking-label">Ticket</span>
              <span class="booking-value">${b.ticketType} x ${b.quantity}</span>
            </div>
            <div class="booking-detail-row">
              <span class="booking-label">Total</span>
              <span class="booking-value total">${formatPKR(b.total)}</span>
            </div>
            ${isCancelled ? `
            <div class="booking-detail-row refund-row">
              <span class="booking-label">Refunded</span>
              <span class="booking-value refund">${formatPKR(preview.refund)}</span>
            </div>
            <div class="booking-detail-row refund-row">
              <span class="booking-label">Fee</span>
              <span class="booking-value refund">${formatPKR(preview.fee)}</span>
            </div>
            ` : ''}
            <span class="status-badge ${statusClass}">${b.status}</span>
            <div class="booking-actions-row">
              <button class="btn-sm view-btn" data-id="${b.bookingId}">View Details</button>
              ${!isCancelled ? `<button class="btn-sm cancel-btn" data-id="${b.bookingId}">Cancel Booking</button>` : ""}
            </div>
          </div>
        </article>
      `;
    }).join("");

    listEl.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => openDetails(btn.dataset.id));
    });

    listEl.querySelectorAll(".cancel-btn").forEach((btn) => {
      btn.addEventListener("click", () => openCancelConfirm(btn.dataset.id));
    });
  }

  function openDetails(id) {
    const b = getBookingById(id);
    if (!b) return;
    const preview = getRefundPreview(b);
    document.getElementById("modal-title").textContent = `Booking ${b.bookingId}`;
    document.getElementById("modal-content").innerHTML = `
      <div style="display:flex;flex-direction:column;gap:0.75rem;">
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Event</span>
          <span class="booking-value">${b.eventTitle}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Booking ID</span>
          <span class="booking-value monospace">${b.bookingId}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Date</span>
          <span class="booking-value">${formatDate(b.date)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Time</span>
          <span class="booking-value">${b.time}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Location</span>
          <span class="booking-value">${b.location}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Ticket Type</span>
          <span class="booking-value">${b.ticketType}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Quantity</span>
          <span class="booking-value">${b.quantity}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Price per Ticket</span>
          <span class="booking-value">${formatPKR(b.pricePerTicket)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Total</span>
          <span class="booking-value total">${formatPKR(b.total)}</span>
        </div>
        ${b.status === "Cancelled" ? `
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Cancellation Fee</span>
          <span class="booking-value refund">${formatPKR(preview.fee)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Refund Amount</span>
          <span class="booking-value refund">${formatPKR(preview.refund)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Cancelled At</span>
          <span class="booking-value">${new Date(b.cancelledAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
        </div>
        ` : ''}
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Customer</span>
          <span class="booking-value">${b.customerName}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Email</span>
          <span class="booking-value">${b.email}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Phone</span>
          <span class="booking-value">${b.phone}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Status</span>
          <span class="status-badge ${b.status === "Confirmed" ? "status-confirmed" : "status-cancelled"}">${b.status}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span class="booking-label">Booked at</span>
          <span class="booking-value">${new Date(b.bookedAt).toLocaleString()}</span>
        </div>
      </div>
    `;
    openModal(detailsModal);
  }

  function openCancelConfirm(id) {
    pendingCancelId = id;
    const b = getBookingById(id);
    const preview = getRefundPreview(b);
    document.getElementById("cancel-message").textContent = `Cancelling "${b.eventTitle}" will incur a fee.`;
    document.getElementById("cancel-refund-details").innerHTML = `
      <div class="refund-preview-row">
        <span class="refund-label">Total Paid</span>
        <span class="refund-value">${formatPKR(b.total)}</span>
      </div>
      <div class="refund-preview-row">
        <span class="refund-label">Cancellation Fee (10%)</span>
        <span class="refund-value">${formatPKR(preview.fee)}</span>
      </div>
      <div class="refund-preview-row refund-highlight">
        <span class="refund-label">Refund Amount</span>
        <span class="refund-value">${formatPKR(preview.refund)}</span>
      </div>
      <p class="refund-note">Refund will be credited in 5-7 working days (demo).</p>
    `;
    openModal(cancelModal);
  }

  cancelYes.addEventListener("click", () => {
    if (pendingCancelId) {
      const b = getBookingById(pendingCancelId);
      const preview = getRefundPreview(b);
      cancelBooking(pendingCancelId);
      closeModal(cancelModal);
      render();
      window.showToast("Booking Cancelled!", "error");
    }
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentFilter = tab.dataset.filter;
      render();
    });
  });

  render();
});
