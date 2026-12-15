document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const urlType = params.get("type");

  const ticketTypeSelect = document.getElementById("ticket-type");
  const quantityInput = document.getElementById("quantity");
  const qtyDecrease = document.getElementById("qty-decrease");
  const qtyIncrease = document.getElementById("qty-increase");
  const confirmBtn = document.getElementById("confirm-btn");

  const summaryEvent = document.getElementById("summary-event");
  const summaryDate = document.getElementById("summary-date");
  const summaryTime = document.getElementById("summary-time");
  const summaryLocation = document.getElementById("summary-location");
  const summaryTicketType = document.getElementById("summary-ticket-type");
  const summaryQuantity = document.getElementById("summary-quantity");
  const summaryPrice = document.getElementById("summary-price");
  const summaryTotal = document.getElementById("summary-total");
  const summaryCategoryBadge = document.getElementById("summary-category-badge");
  const summaryPriceChip = document.getElementById("summary-price-chip");
  const summaryEventImage = document.getElementById("summary-event-image");

  const typeCards = document.querySelectorAll(".ticket-type-card");
  const priceStandard = document.getElementById("price-standard");
  const priceVip = document.getElementById("price-vip");

  const fields = {
    name: { el: document.getElementById("customer-name"), err: document.getElementById("name-error") },
    email: { el: document.getElementById("customer-email"), err: document.getElementById("email-error") },
    phone: { el: document.getElementById("customer-phone"), err: document.getElementById("phone-error") },
    terms: { el: document.getElementById("terms"), err: document.getElementById("terms-error") }
  };

  let event = null;
  let selectedType = ticketTypes[0];

  if (!id || !Number.isFinite(id)) {
    document.body.innerHTML = `
      <nav class="navbar"><div class="container"><div class="logo">Event<span>Ease</span></div><ul class="nav-links"></ul><a href="events.html" class="btn-primary">Book Now</a><button class="hamburger" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button></div></nav>
      <section class="events-section"><div class="container"><div class="not-found" style="text-align:center;padding:3rem;"><p>Event not found</p><a href="events.html" class="btn-primary">Back to Events</a></div></div></section>
      <footer><div class="container"><div class="footer-brand">Event<span>Ease</span></div><div class="footer-bottom">&copy; 2026 EventEase. All rights reserved.</div></div></footer>
      <script src="js/main.js"></script>`;
    document.title = "Event not found | EventEase";
    return;
  }

  event = events.find((e) => e.id === id);
  if (!event) {
    document.body.innerHTML = `
      <nav class="navbar"><div class="container"><div class="logo">Event<span>Ease</span></div><ul class="nav-links"></ul><a href="events.html" class="btn-primary">Book Now</a><button class="hamburger" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button></div></nav>
      <section class="events-section"><div class="container"><div class="not-found" style="text-align:center;padding:3rem;"><p>Event not found</p><a href="events.html" class="btn-primary">Back to Events</a></div></div></section>
      <footer><div class="container"><div class="footer-brand">Event<span>Ease</span></div><div class="footer-bottom">&copy; 2026 EventEase. All rights reserved.</div></div></footer>
      <script src="js/main.js"></script>`;
    document.title = "Event not found | EventEase";
    return;
  }

  document.title = `${event.title} | EventEase`;

  ticketTypeSelect.innerHTML = ticketTypes.map((t) => {
    const price = event.price * t.multiplier;
    return `<option value="${t.name}" data-multiplier="${t.multiplier}">${t.name} - ${formatPKR(price)}</option>`;
  }).join("");

  setText("price-standard", formatPKR(event.price * ticketTypes[0].multiplier));
  setText("price-vip", formatPKR(event.price * ticketTypes[1].multiplier));

  setSrc("summary-event-image", getEventImage(event));
  const simg = document.getElementById("summary-event-image");
  if (simg) simg.alt = event.title;
  setText("summary-category-badge", event.category);
  setText("summary-price-chip", formatPKR(event.price));
  if (urlType) {
    const match = ticketTypes.find((t) => t.name.toLowerCase() === urlType.toLowerCase());
    if (match) {
      ticketTypeSelect.value = match.name;
      selectedType = match;
      typeCards.forEach(card => {
        if (card.dataset.type === match.name) {
          card.classList.add("selected");
          card.querySelector("input").checked = true;
        } else {
          card.classList.remove("selected");
          card.querySelector("input").checked = false;
        }
      });
    }
  } else {
    selectedType = ticketTypes[0];
    typeCards[0].classList.add("selected");
    typeCards[0].querySelector("input").checked = true;
  }

  function getSelectedType() {
    const name = ticketTypeSelect.value;
    return ticketTypes.find((t) => t.name === name);
  }

  function selectTypeCard(typeName) {
    typeCards.forEach(card => {
      if (card.dataset.type === typeName) {
        card.classList.add("selected");
        card.querySelector("input").checked = true;
      } else {
        card.classList.remove("selected");
        card.querySelector("input").checked = false;
      }
    });
    ticketTypeSelect.value = typeName;
    selectedType = ticketTypes.find((t) => t.name === typeName);
    ticketTypeSelect.dispatchEvent(new Event("change"));
  }

  typeCards.forEach(card => {
    card.addEventListener("click", () => {
      selectTypeCard(card.dataset.type);
    });
  });

  function updateSummary() {
    const type = getSelectedType();
    selectedType = type;
    const qty = parseInt(quantityInput.value) || 1;
    const pricePerTicket = event.price * type.multiplier;
    const total = pricePerTicket * qty;

    setText("summary-event", event.title);
    setText("summary-date", event.date);
    setText("summary-time", event.time);
    setText("summary-location", event.location);
    setText("summary-ticket-type", type.name);
    setText("summary-quantity", qty);
    setText("summary-price", formatPKR(pricePerTicket));

    const totalEl = document.getElementById("summary-total");
    if (totalEl) {
      totalEl.textContent = formatPKR(total);
      totalEl.classList.remove("total-pop");
      void totalEl.offsetWidth;
      totalEl.classList.add("total-pop");
    }

    setText("summary-price-chip", formatPKR(pricePerTicket));
  }

  ticketTypeSelect.addEventListener("change", updateSummary);
  quantityInput.addEventListener("input", updateSummary);

  qtyDecrease.addEventListener("click", () => {
    const val = parseInt(quantityInput.value) || 1;
    if (val > 1) quantityInput.value = val - 1;
    updateSummary();
  });

  qtyIncrease.addEventListener("click", () => {
    const val = parseInt(quantityInput.value) || 1;
    if (val < 10) quantityInput.value = val + 1;
    updateSummary();
  });

  updateSummary();

  function clearError(key) {
    fields[key].el.classList.remove("error");
    fields[key].err.textContent = "";
  }

  function showError(key, msg) {
    fields[key].el.classList.add("error");
    fields[key].err.textContent = msg;
  }

  function validateName() {
    const val = fields.name.el.value.trim();
    if (val.length < 3) {
      showError("name", "Name must be at least 3 characters");
      return false;
    }
    if (!/^[A-Za-z\s]+$/.test(val)) {
      showError("name", "Name must contain only letters and spaces");
      return false;
    }
    clearError("name");
    return true;
  }

  function validateEmail() {
    const val = fields.email.el.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      showError("email", "Please enter a valid email address");
      return false;
    }
    clearError("email");
    return true;
  }

  function validatePhone() {
    const val = fields.phone.el.value.trim().replace(/\s/g, "");
    if (!/^(\+92|0)?3\d{9}$/.test(val)) {
      showError("phone", "Enter a valid Pakistani number (03XXXXXXXXX or +923XXXXXXXXX)");
      return false;
    }
    clearError("phone");
    return true;
  }

  function validateQuantity() {
    const val = parseInt(quantityInput.value);
    if (!val || val < 1 || val > 10) {
      quantityInput.classList.add("error");
      return false;
    }
    quantityInput.classList.remove("error");
    return true;
  }

  function validateTerms() {
    if (!fields.terms.el.checked) {
      showError("terms", "You must agree to the terms");
      return false;
    }
    clearError("terms");
    return true;
  }

  fields.name.el.addEventListener("blur", validateName);
  fields.name.el.addEventListener("input", clearError.bind(null, "name"));
  fields.email.el.addEventListener("blur", validateEmail);
  fields.email.el.addEventListener("input", clearError.bind(null, "email"));
  fields.phone.el.addEventListener("blur", validatePhone);
  fields.phone.el.addEventListener("input", clearError.bind(null, "phone"));
  fields.terms.el.addEventListener("change", validateTerms);

  document.getElementById("booking-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const ok = validateName() && validateEmail() && validatePhone() && validateQuantity() && validateTerms();
    if (!ok) return;

    const type = getSelectedType();
    const qty = parseInt(quantityInput.value);
    const pricePerTicket = event.price * type.multiplier;
    const total = pricePerTicket * qty;

    const booking = {
      bookingId: generateBookingId(),
      eventId: event.id,
      eventTitle: event.title,
      eventEmoji: event.emoji,
      date: event.date,
      time: event.time,
      location: event.location,
      ticketType: type.name,
      quantity: qty,
      pricePerTicket: pricePerTicket,
      total: total,
      customerName: fields.name.el.value.trim(),
      email: fields.email.el.value.trim(),
      phone: fields.phone.el.value.trim().replace(/\s/g, ""),
      bookedAt: new Date().toISOString(),
      status: "Confirmed"
    };

    saveBooking(booking);

    confirmBtn.disabled = true;
    confirmBtn.textContent = "Booking Confirmed...";

    window.location.href = `confirmation.html?bid=${booking.bookingId}`;
  });
});
