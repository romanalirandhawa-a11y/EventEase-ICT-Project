const STORAGE_KEY = "eventease_bookings";
const CANCELLATION_FEE_PERCENT = 10;

function getBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveBooking(booking) {
  const bookings = getBookings();
  bookings.push(booking);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

function cancelBooking(bookingId) {
  const bookings = getBookings();
  const booking = bookings.find((b) => b.bookingId === bookingId);
  if (booking) {
    booking.status = "Cancelled";
    booking.cancelledAt = new Date().toISOString();
    booking.cancellationFee = Math.round(booking.total * (CANCELLATION_FEE_PERCENT / 100));
    booking.refundAmount = booking.total - booking.cancellationFee;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }
}

function getRefundPreview(booking) {
  const fee = booking.cancellationFee || Math.round(booking.total * (CANCELLATION_FEE_PERCENT / 100));
  const refund = booking.refundAmount || booking.total - fee;
  return { fee, refund };
}

function getBookingById(bookingId) {
  return getBookings().find((b) => b.bookingId === bookingId);
}

function generateBookingId() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let id;
  do {
    id = "EE-";
    for (let i = 0; i < 6; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  } while (getBookingById(id));
  return id;
}

function formatPKR(amount) {
  return "PKR " + amount.toLocaleString();
}
