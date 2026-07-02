document.getElementById("exploreBtn").addEventListener("click", () => {
    window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
    });
});


document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

/* =========================================================
   HERO VIDEO — stays static (paused, dimmed/desaturated)
   until the visitor presses play. Sound stays off until
   the visitor presses the sound button.
========================================================= */

const heroVideo = document.getElementById("heroVideo");
const playBtn = document.getElementById("playBtn");
const soundBtn = document.getElementById("soundBtn");

if (heroVideo) {
    heroVideo.pause();
    heroVideo.currentTime = 0;
}

if (playBtn && heroVideo) {
    playBtn.addEventListener("click", () => {
        if (heroVideo.paused) {
            heroVideo.play();
            heroVideo.classList.add("is-playing");
            playBtn.classList.add("is-playing");
            playBtn.setAttribute("aria-pressed", "true");
            playBtn.setAttribute("aria-label", "Pause video");
        } else {
            heroVideo.pause();
            heroVideo.classList.remove("is-playing");
            playBtn.classList.remove("is-playing");
            playBtn.setAttribute("aria-pressed", "false");
            playBtn.setAttribute("aria-label", "Play video");
        }
    });
}

if (soundBtn && heroVideo) {
    soundBtn.addEventListener("click", () => {
        heroVideo.muted = !heroVideo.muted;
        const isUnmuted = !heroVideo.muted;
        soundBtn.setAttribute("aria-pressed", String(isUnmuted));
        soundBtn.setAttribute("aria-label", isUnmuted ? "Mute sound" : "Unmute sound");
    });
}

/* =========================================================
   HERO PARTICLES — a handful of drifting light specks
========================================================= */

const particleField = document.getElementById("heroParticles");

if (particleField) {
    const PARTICLE_COUNT = 24;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = document.createElement("span");
        p.className = "hero-particle";

        const left = Math.random() * 100;
        const size = 2 + Math.random() * 3;
        const duration = 10 + Math.random() * 12;
        const delay = Math.random() * 14;
        const drift = (Math.random() * 80 - 40) + "px";

        p.style.left = left + "%";
        p.style.width = size + "px";
        p.style.height = size + "px";
        p.style.animationDuration = duration + "s";
        p.style.animationDelay = "-" + delay + "s";
        p.style.setProperty("--drift", drift);

        particleField.appendChild(p);
    }
}

/* =========================================================
   HERO PARALLAX — hero content drifts gently with the
   cursor for a subtle "cool" depth effect
========================================================= */

const heroSection = document.getElementById("home");
const heroContentEl = document.getElementById("heroContent");

if (heroSection && heroContentEl) {
    heroSection.addEventListener("mousemove", (e) => {
        const rect = heroSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        heroContentEl.style.transform = `translate(${x * 18}px, ${y * 14}px)`;
    });

    heroSection.addEventListener("mouseleave", () => {
        heroContentEl.style.transform = "translate(0, 0)";
    });
}

/* =========================================================
   PERFORMANCE STATS — count up only when the section
   actually scrolls into view, with easing + stagger
========================================================= */

function animateCounter(counter) {
    const target = +counter.getAttribute("data-target");
    const isDecimal = !Number.isInteger(target);
    const duration = 1800;
    const startTime = performance.now();

    function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const value = target * eased;

        counter.innerText = isDecimal ? value.toFixed(1) : Math.floor(value);

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            counter.innerText = isDecimal ? target.toFixed(1) : target;
            counter.closest(".stat-box").classList.add("done");
        }
    }

    requestAnimationFrame(step);
}

const statBoxes = document.querySelectorAll(".stat-box");

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const box = entry.target;
        const delay = +(box.getAttribute("data-delay") || 0);
        const counter = box.querySelector(".count");

        box.classList.add("in-view");

        setTimeout(() => animateCounter(counter), delay);

        statObserver.unobserve(box);
    });
}, { threshold: 0.4 });

statBoxes.forEach(box => statObserver.observe(box));

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

const carDatabase = [
    {
        name: "NIIR GT-X",
        price: 120000,
        type: "sports",
        spec: "380 km/h • 2.4s",
        img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
    },
    {
        name: "NIIR VANTA",
        price: 150000,
        type: "sports",
        spec: "410 km/h • 2.2s",
        img: "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=800"
    },
    {
        name: "NIIR VANTA LUX",
        price: 90000,
        type: "luxury",
        spec: "Comfort • AI Drive Assist",
        img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=800"
    },
    {
        name: "NIIR ECLIPSE",
        price: 70000,
        type: "electric",
        spec: "EV • Smart AI System",
        img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=800"
    },
    {
        name: "NIIR URBAN X",
        price: 45000,
        type: "suv",
        spec: "City SUV • Comfort Drive",
        img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=800"
    },
    {
        name: "NIIR URBAN X",
        price: 50000,
        type: "suv",
        spec: "City SUV • Forget the world",
        img: "car3.png"
    }
];

function recommendCar() {

    const budget = parseInt(document.getElementById("budget").value);
    const type = document.getElementById("type").value;
    const resultBox = document.getElementById("result");

    if (!budget || !type) {
        resultBox.innerHTML = "<p>Please enter budget and select type.</p>";
        return;
    }

    let filtered = carDatabase.filter(car => car.price <= budget);
    filtered = filtered.filter(car => car.type === type);

    resultBox.innerHTML = "";

    if (filtered.length === 0) {
        resultBox.innerHTML = "<p>No NIIR vehicle matches your budget & preferences.</p>";
        return;
    }

    filtered.forEach((car, i) => {
        resultBox.innerHTML += `
            <div class="result-card" style="animation-delay:${i * 0.08}s">
                <img src="${car.img}" />
                <h3>${car.name}</h3>
                <p>${car.spec}</p>
                <span>$${car.price}</span>
            </div>
        `;
    });
}

/* =========================================================
   VEHICLE DETAIL DATA — one entry per card, matched by
   the data-index attribute on .vehicle-card in the HTML
========================================================= */

const vehicleDetails = [
    {
        name: "NIIR GT-X",
        tag: "SPORTS",
        img: "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1200",
        desc: "A precision-built sports coupe designed to disappear into the night and reappear on the podium. The GT-X pairs a carbon monocoque chassis with an adaptive aero package tuned for stability past 300 km/h.",
        price: "$120,000",
        specs: [
            { label: "Top Speed", value: "340 km/h" },
            { label: "0–100 km/h", value: "2.8s" },
            { label: "Horsepower", value: "780 hp" },
            { label: "Drivetrain", value: "AWD" }
        ]
    },
    {
        name: "NIIR VANTA",
        tag: "HYPERCAR",
        img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200",
        desc: "The flagship of the NIIR line. VANTA exists for one reason — to be the fastest thing on the road without asking permission. Twin-turbo architecture, track-derived suspension, zero compromise.",
        price: "$150,000",
        specs: [
            { label: "Top Speed", value: "380 km/h" },
            { label: "0–100 km/h", value: "2.4s" },
            { label: "Horsepower", value: "920 hp" },
            { label: "Drivetrain", value: "RWD" }
        ]
    },
    {
        name: "NIIR SPECTRE",
        tag: "GRAND TOURER",
        img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1200",
        desc: "Effortless, silent, commanding. SPECTRE trades outright aggression for composure — a grand tourer built for long distances and longer stares. AI-assisted drive modes adapt to road and driver in real time.",
        price: "$135,000",
        specs: [
            { label: "Top Speed", value: "320 km/h" },
            { label: "0–100 km/h", value: "3.1s" },
            { label: "Horsepower", value: "690 hp" },
            { label: "Drivetrain", value: "AWD" }
        ]
    },
    {
        name: "NIIR ECLIPSE",
        tag: "ELECTRIC",
        img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?q=80&w=1200",
        desc: "Fully electric, fully aware. ECLIPSE runs on a next-gen solid-state pack and a smart AI co-pilot system that learns your driving style — silent power delivery with instant torque from a standstill.",
        price: "$70,000",
        specs: [
            { label: "Top Speed", value: "310 km/h" },
            { label: "0–100 km/h", value: "3.5s" },
            { label: "Range", value: "540 km" },
            { label: "Drivetrain", value: "AWD" }
        ]
    },
    {
        name: "NIIR URBAN-X",
        tag: "CITY SUV",
        img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200",
        desc: "Built for the city that never idles. URBAN-X blends SUV comfort with NIIR's performance DNA — raised stance, reinforced cabin, and enough presence to own every lane it enters.",
        price: "$50,000",
        specs: [
            { label: "Top Speed", value: "300 km/h" },
            { label: "0–100 km/h", value: "4.1s" },
            { label: "Horsepower", value: "520 hp" },
            { label: "Drivetrain", value: "AWD" }
        ]
    }
];

/* =========================================================
   MODAL LOGIC
========================================================= */

const vehicleModal = document.getElementById("vehicleModal");
const modalOverlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");
const modalVisual = document.getElementById("modalVisual");
const modalTag = document.getElementById("modalTag");
const modalName = document.getElementById("modalName");
const modalDesc = document.getElementById("modalDesc");
const modalSpecs = document.getElementById("modalSpecs");
const modalPrice = document.getElementById("modalPrice");

function openVehicleModal(index) {
    const car = vehicleDetails[index];
    if (!car) return;

    modalVisual.style.backgroundImage = `url('${car.img}')`;
    modalTag.textContent = car.tag;
    modalName.textContent = car.name;
    modalDesc.textContent = car.desc;
    modalPrice.textContent = car.price;

    modalSpecs.innerHTML = "";
    car.specs.forEach(spec => {
        modalSpecs.innerHTML += `
            <div class="spec-item">
                <span>${spec.label}</span>
                <strong>${spec.value}</strong>
            </div>
        `;
    });

    vehicleModal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeVehicleModal() {
    vehicleModal.classList.remove("open");
    document.body.style.overflow = "";
}

document.querySelectorAll(".details-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const card = btn.closest(".vehicle-card");
        const index = +card.getAttribute("data-index");
        openVehicleModal(index);
    });
});

modalClose.addEventListener("click", closeVehicleModal);
modalOverlay.addEventListener("click", closeVehicleModal);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && vehicleModal.classList.contains("open")) {
        closeVehicleModal();
    }
});

/* =========================================================
   DYNAMIC CAROUSEL — centers the closest card, scales it
   up and dims the rest as the user scrolls or drags
========================================================= */

const slider = document.querySelector(".vehicle-slider");
const cards = document.querySelectorAll(".vehicle-card");

function updateActiveCard() {
    const sliderRect = slider.getBoundingClientRect();
    const sliderCenter = sliderRect.left + sliderRect.width / 2;

    let closestCard = null;
    let closestDistance = Infinity;

    cards.forEach(card => {
        const cardRect = card.getBoundingClientRect();
        const cardCenter = cardRect.left + cardRect.width / 2;
        const distance = Math.abs(sliderCenter - cardCenter);

        if (distance < closestDistance) {
            closestDistance = distance;
            closestCard = card;
        }
    });

    cards.forEach(card => card.classList.remove("active"));
    if (closestCard) closestCard.classList.add("active");
}

let scrollTicking = false;
slider.addEventListener("scroll", () => {
    if (!scrollTicking) {
        requestAnimationFrame(() => {
            updateActiveCard();
            scrollTicking = false;
        });
        scrollTicking = true;
    }
});

window.addEventListener("load", () => {
    // center the first card on load
    const firstCard = cards[0];
    if (firstCard) {
        slider.scrollLeft = firstCard.offsetLeft - (slider.clientWidth / 2) + (firstCard.clientWidth / 2);
    }
    updateActiveCard();
});

window.addEventListener("resize", updateActiveCard);

/* ===== DRAGGABLE SLIDER ===== */

let isDragging = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (e) => {
    isDragging = true;
    slider.classList.add("dragging");
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener("mouseleave", () => {
    isDragging = false;
    slider.classList.remove("dragging");
});

slider.addEventListener("mouseup", () => {
    isDragging = false;
    slider.classList.remove("dragging");
});

slider.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;
    slider.scrollLeft = scrollLeft - walk;
});

/* ===== CARD TILT — subtle 3D tilt + light-follow on the
   active card as the cursor moves across it ===== */

cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        if (!card.classList.contains("active") || isDragging) return;

        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const rotateX = (0.5 - y) * 10;
        const rotateY = (x - 0.5) * 10;

        card.style.transform = `scale(1.06) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
    });

    card.addEventListener("mouseleave", () => {
        if (card.classList.contains("active")) {
            card.style.transform = "scale(1.06) rotateX(0) rotateY(0)";
        }
    });
});

/* ===== CONTACT FORM ALERT ===== */

const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", () => {

    const inputs = document.querySelectorAll(
        ".contact-container input, .contact-container textarea"
    );

    let isEmpty = false;

    inputs.forEach(input => {
        if (input.value.trim() === "") {
            isEmpty = true;
        }
    });

    if (isEmpty) {
        alert("Please fill all fields.");
        return;
    }

    alert("Message submitted successfully.");

    inputs.forEach(input => {
        input.value = "";
    });

});

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuToggle || !navLinks) {
        console.log("Navbar elements not found");
        return;
    }

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

});

/* FOOTER — auto-fill current year */
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}