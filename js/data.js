const events = [
  {
    id: 1,
    title: "Sufi Night Live",
    category: "concert",
    date: "2026-12-20",
    time: "08:00 PM",
    location: "Beach Luxury Hotel, Karachi",
    price: 2500,
    emoji: "🎵",
    image: "images/event-1.jpg",
    description: "An evening of soulful Sufi music under the stars. Experience mystical melodies that touch the heart and calm the soul."
  },
  {
    id: 2,
    title: "Karachi Jazz Fest",
    category: "concert",
    date: "2026-12-28",
    time: "07:00 PM",
    location: "Avari Towers, Karachi",
    price: 3000,
    emoji: "🎷",
    image: "images/event-2.jpg",
    description: "Live jazz performances by top local and international artists. A night of smooth tunes and great vibes."
  },
  {
    id: 3,
    title: "Web Development Bootcamp",
    category: "workshop",
    date: "2027-01-10",
    time: "10:00 AM",
    location: "NIC Karachi",
    price: 5000,
    emoji: "💻",
    image: "images/event-3.jpg",
    description: "Hands-on workshop to build modern websites with HTML, CSS, and JavaScript. Perfect for beginners and students."
  },
  {
    id: 4,
    title: "Photography Masterclass",
    category: "workshop",
    date: "2027-01-17",
    time: "09:00 AM",
    location: "The Second Floor (T2F), Karachi",
    price: 4500,
    emoji: "📷",
    image: "images/event-4.jpg",
    description: "Learn professional photography techniques from experts. Capture stunning shots with your camera or smartphone."
  },
  {
    id: 5,
    title: "Future of Tech Summit",
    category: "seminar",
    date: "2027-02-05",
    time: "02:00 PM",
    location: "Regent Plaza, Karachi",
    price: 2000,
    emoji: "🖥️",
    image: "images/event-5.jpg",
    description: "Industry leaders share insights on AI, blockchain, and emerging technologies shaping the future of business."
  },
  {
    id: 6,
    title: "Personal Finance Seminar",
    category: "seminar",
    date: "2027-02-12",
    time: "04:00 PM",
    location: "Pearl Continental, Karachi",
    price: 1800,
    emoji: "💰",
    image: "images/event-6.jpg",
    description: "Smart strategies for saving, investing, and managing money. Take control of your financial future today."
  },
  {
    id: 7,
    title: "IOBM Career Fair 2027",
    category: "university",
    date: "2027-03-01",
    time: "10:00 AM",
    location: "IOBM Campus, Korangi Creek, Karachi",
    price: 1200,
    emoji: "🎓",
    image: "images/event-7.jpg",
    description: "Connect with top employers and explore internship and job opportunities. Open to all university students."
  },
  {
    id: 8,
    title: "KU Science Expo",
    category: "university",
    date: "2027-03-15",
    time: "11:00 AM",
    location: "University of Karachi, Karachi",
    price: 800,
    emoji: "🔬",
    image: "images/event-8.jpg",
    description: "Student-led science projects and innovations on display. Explore the future of research and discovery."
  }
];

function getEventImage(event) {
  if (event && event.image) {
    return event.image;
  }
  return "images/hero.jpg";
}

function renderEventCard(event) {
  return `
    <article class="event-card">
      <div class="event-card-img">
        <img src="${getEventImage(event)}" alt="${event.title}" width="400" height="250" loading="lazy" onerror="this.onerror=null;this.src='images/hero.jpg';this.style.display='none';this.parentElement.style.background='var(--primary)'">
        <span class="category-badge">${event.category}</span>
        <span class="price-chip">PKR ${event.price.toLocaleString()}</span>
      </div>
      <div class="event-card-content">
        <h3>${event.title}</h3>
        <div class="event-card-meta">
          <span>${event.date}</span>
          <span>${event.time}</span>
          <span>${event.location}</span>
        </div>
        <a href="event-details.html?id=${event.id}" class="btn-primary">View Details</a>
      </div>
    </article>
  `;
}

const ticketTypes = [
  { name: "Standard", multiplier: 1, perks: "General entry" },
  { name: "VIP", multiplier: 2, perks: "Priority entry + front seating" }
];

/* ============ SHARED DOM HELPERS ============ */
function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setSrc(id, value) {
  const el = document.getElementById(id);
  if (el) el.src = value;
}

function getEl(id) {
  return document.getElementById(id);
}
