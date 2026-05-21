// ── DESTINATIONS DATA ──
const destinations = [
  {
    id: 1,
    name: "Islas de Gigantes",
    city: "Carles",
    category: "Island",
    image: "images/image8.jpg",
    description: "Famous island destination with white sand beaches and dramatic rock formations. Known for scallops and stunning seascapes.",
    entranceFee: "Environmental Fee: ₱75",
    hours: "Open 24 Hours",
    activities: "Island hopping, swimming, snorkeling, seafood dining",
    bestTime: "November to May",
    tips: "Bring sunscreen and waterproof bags. Book a boat tour in advance during peak season."
  },
  {
    id: 2,
    name: "Miagao Church",
    city: "Miagao",
    category: "Historical Site",
    image: "images/image3.jpg",
    description: "A UNESCO World Heritage Site, this Baroque church was built in 1797 during the Spanish colonial era with unique carvings of local flora.",
    entranceFee: "Free",
    hours: "8:00 AM - 5:00 PM",
    activities: "Sightseeing, photography, historical tours",
    bestTime: "Morning",
    tips: "Wear proper attire inside the church. Arrive early to avoid crowds."
  },
  {
    id: 3,
    name: "Garin Farm",
    city: "San Joaquin",
    category: "Adventure",
    image: "images/image4.jpeg",
    description: "A pilgrimage and resort destination featuring a farm zoo, biblical life-size statues, zipline, and swimming pools set on a hillside.",
    entranceFee: "₱150",
    hours: "8:00 AM - 6:00 PM",
    activities: "Swimming, zipline, pilgrimage, farm tour",
    bestTime: "Summer season",
    tips: "Prepare for walking uphill. Bring comfortable shoes."
  },
  {
    id: 4,
    name: "Sicogon Island",
    city: "Carles",
    category: "Beach",
    image: "images/image5.jpg",
    description: "A pristine island with white sand beaches, crystal-clear waters, and a laid-back atmosphere perfect for relaxation and water sports.",
    entranceFee: "Free",
    hours: "Open 24 Hours",
    activities: "Swimming, kayaking, island tours, beach volleyball",
    bestTime: "November to May",
    tips: "Book accommodations early during peak season."
  },
  {
    id: 5,
    name: "Concepcion Islands",
    city: "Concepcion",
    category: "Island",
    image: "images/image10.avif",
    description: "A group of stunning islands in the Visayan Sea perfect for island hopping, camping under the stars, and underwater exploration.",
    entranceFee: "₱50",
    hours: "Open 24 Hours",
    activities: "Camping, snorkeling, boating, fishing",
    bestTime: "Summer (March–May)",
    tips: "Bring extra drinking water. Hire a local boatman."
  },
  {
    id: 6,
    name: "Bulabog Putian National Park",
    city: "Dingle",
    category: "Mountain",
    image: "images/image11.jpg",
    description: "A protected mountain and cave area in Dingle, ideal for hiking and cave exploration with stunning views of the Iloilo countryside.",
    entranceFee: "₱40",
    hours: "6:00 AM - 5:00 PM",
    activities: "Hiking, cave exploration, bird watching",
    bestTime: "Dry season (November–May)",
    tips: "Hire a local guide for safety. Wear sturdy shoes."
  },
  {
    id: 7,
    name: "Nadsadjan Falls",
    city: "Igbaras",
    category: "Waterfall",
    image: "images/image12.jpg",
    description: "A scenic multi-tiered waterfall hidden in the mountains of Igbaras, offering a refreshing swimming hole and peaceful trekking trail.",
    entranceFee: "₱30",
    hours: "7:00 AM - 4:00 PM",
    activities: "Swimming, trekking, photography",
    bestTime: "Morning",
    tips: "Wear trekking sandals. Best visited after rainy season."
  },
  {
    id: 8,
    name: "La Paz Batchoy Food Trail",
    city: "Iloilo City",
    category: "Food Destination",
    image: "images/image13.jpg",
    description: "Experience the iconic La Paz Batchoy, a rich noodle soup with pork organs and chicharron, originating from the La Paz district of Iloilo City.",
    entranceFee: "Depends on restaurant",
    hours: "Varies by establishment",
    activities: "Food trip, culinary tour",
    bestTime: "Anytime",
    tips: "Try Ted's Oldtimer La Paz Batchoy for an authentic experience."
  }
];

// ── IMG HELPER ──
// Returns an <img> tag; if the image fails to load, shows a labeled placeholder div instead.
function makeImg(src, alt, className, inlineStyle) {
  var img = document.createElement('img');
  img.src = src;
  img.alt = alt || '';
  if (className)   img.className = className;
  if (inlineStyle) img.setAttribute('style', inlineStyle);
  img.onerror = function () {
    var ph = document.createElement('div');
    if (className)   ph.className = className;
    if (inlineStyle) ph.setAttribute('style', inlineStyle);
    ph.style.display          = 'flex';
    ph.style.alignItems       = 'center';
    ph.style.justifyContent   = 'center';
    ph.style.flexDirection    = 'column';
    ph.style.gap              = '6px';
    ph.style.background       = 'linear-gradient(135deg,#c8a87a,#8B5A2B)';
    ph.style.color            = 'rgba(255,255,255,0.85)';
    ph.style.fontSize         = '0.75rem';
    ph.style.textAlign        = 'center';
    ph.style.padding          = '8px';
    ph.innerHTML = '<span style="font-size:2rem;opacity:0.6;">&#128247;</span><span>' + (alt || 'Image') + '</span>';
    if (this.parentNode) this.parentNode.replaceChild(ph, this);
  };
  return img;
}

// ── NAVBAR: ACTIVE LINK & TOGGLE ──
document.addEventListener('DOMContentLoaded', function () {
  var page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
  var toggle = document.getElementById('navToggle');
  var menu   = document.getElementById('navLinks');
  if (toggle && menu) {
    toggle.addEventListener('click', function () { menu.classList.toggle('open'); });
  }
});

// ── MODAL HELPERS ──
function openModal(overlay) {
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(overlay) {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ── LIGHTBOX STATE ──
var lightboxSrcs = [];
var lightboxCaps = [];
var lightboxIdx  = 0;

function lightboxNav(dir) {
  lightboxIdx = (lightboxIdx + dir + lightboxSrcs.length) % lightboxSrcs.length;
  var imgEl = document.getElementById('lightboxImg');
  var capEl = document.getElementById('lightboxCaption');
  if (imgEl) { imgEl.src = lightboxSrcs[lightboxIdx]; imgEl.alt = lightboxCaps[lightboxIdx] || ''; }
  if (capEl) capEl.textContent = lightboxCaps[lightboxIdx] || '';
}

// ── FORM VALIDATION HELPER ──
function validateField(input, errorEl, validator, message) {
  var value = input.value.trim();
  var valid = validator(value);
  if (!valid) {
    input.classList.add('error');
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  } else {
    input.classList.remove('error');
    errorEl.classList.remove('visible');
  }
  return valid;
}