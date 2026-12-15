document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const bid = params.get("bid");

  const notFound = document.getElementById("confirmation-not-found");
  const card = document.getElementById("confirmation-card");

  if (!bid) {
    if (notFound) notFound.style.display = "block";
    if (card) card.style.display = "none";
    document.title = "Booking not found | EventEase";
    return;
  }

  const booking = getBookingById(bid);
  if (!booking) {
    if (notFound) notFound.style.display = "block";
    if (card) card.style.display = "none";
    document.title = "Booking not found | EventEase";
    return;
  }

  if (notFound) notFound.style.display = "none";
  if (card) card.style.display = "block";
  document.title = `Booking ${booking.bookingId} | EventEase`;

  const event = events.find((e) => e.id === booking.eventId);

  setText("ticket-booking-id", booking.bookingId);
  setText("ticket-event-title", booking.eventTitle);
  setText("ticket-date", booking.date);
  setText("ticket-time", booking.time);
  setText("ticket-location", booking.location);
  setText("ticket-type", booking.ticketType);
  setText("ticket-quantity", booking.quantity);
  setText("ticket-customer", booking.customerName);
  setText("ticket-total", formatPKR(booking.total));
  setText("ticket-booked-date", new Date(booking.bookedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }));

  if (event) {
    setSrc("ticket-banner-img", event.image);
    const bannerImg = document.getElementById("ticket-banner-img");
    if (bannerImg) bannerImg.alt = event.title;
    setText("ticket-category-badge", event.category);
  }

  // Clean SVG dummy QR code (sharp on screen & print)
  const qrGrid = document.getElementById("ticket-qr");
  if (qrGrid) {
    qrGrid.innerHTML = "";
    const size = 21;
    let hash = 0;
    for (let i = 0; i < booking.bookingId.length; i++) {
      hash = ((hash << 5) - hash + booking.bookingId.charCodeAt(i)) | 0;
    }
    const seeded = () => {
      hash = ((hash * 16807) % 2147483647 + 2147483647) % 2147483647;
      return hash / 2147483647;
    };

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "140");
    svg.setAttribute("height", "140");
    svg.setAttribute("viewBox", "0 0 140 140");
    svg.setAttribute("shape-rendering", "crispEdges");

    const bg = document.createElementNS(svgNS, "rect");
    bg.setAttribute("width", "140");
    bg.setAttribute("height", "140");
    bg.setAttribute("fill", "#fff");
    svg.appendChild(bg);

    const cellSize = 140 / size;
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        const isFinder = (
          (row < 7 && col < 7) ||
          (row < 7 && col >= size - 7) ||
          (row >= size - 7 && col < 7)
        );
        let filled = false;
        if (isFinder) {
          const isEdge = (row === 0 || row === 6 || col === 0 || col === 6);
          const isCenter = (row >= 2 && row <= 4 && col >= 2 && col <= 4);
          if (isEdge || isCenter) filled = true;
        } else if (seeded() > 0.65) {
          filled = true;
        }
        if (filled) {
          const rect = document.createElementNS(svgNS, "rect");
          rect.setAttribute("x", col * cellSize);
          rect.setAttribute("y", row * cellSize);
          rect.setAttribute("width", cellSize);
          rect.setAttribute("height", cellSize);
          rect.setAttribute("fill", "#000");
          svg.appendChild(rect);
        }
      }
    }
    qrGrid.appendChild(svg);
  }
});
