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

const counters = document.querySelectorAll(".count");

counters.forEach(counter => {
    counter.innerText = "0";

    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){
            counter.innerText = Math.ceil(current + increment);
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target;
        }
    };

    updateCounter();
});

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){
    const windowHeight = window.innerHeight;

    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    const hero = document.querySelector(".hero");

    // move background slightly slower than scroll
    hero.style.backgroundPosition = `center ${scrollY * 0.4}px`;
});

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

function recommendCar(){

    const budget = parseInt(document.getElementById("budget").value);
    const type = document.getElementById("type").value;
    const resultBox = document.getElementById("result");

    if(!budget || !type){
        resultBox.innerHTML = "<p>Please enter budget and select type.</p>";
        return;
    }

    // STEP 1: FILTER BY BUDGET
    let filtered = carDatabase.filter(car => car.price <= budget);

    // STEP 2: FILTER BY TYPE
    filtered = filtered.filter(car => car.type === type);

    // STEP 3: SHOW RESULT
    resultBox.innerHTML = "";

    if(filtered.length === 0){
        resultBox.innerHTML = "<p>No NIIR vehicle matches your budget & preferences.</p>";
        return;
    }

    filtered.forEach(car => {
        resultBox.innerHTML += `
            <div class="result-card">
                <img src="${car.img}" />
                <h3>${car.name}</h3>
                <p>${car.spec}</p>
                <span>$${car.price}</span>
            </div>
        `;
    });
}

/* DUPLICATE CARDS FOR TRUE INFINITE LOOP */

const vehicleGrid = document.querySelector(".vehicle-grid");

vehicleGrid.innerHTML += vehicleGrid.innerHTML;

/* ===== DRAGGABLE SLIDER ===== */

const slider = document.querySelector(".vehicle-slider");

let isDragging = false;
let startX;
let scrollLeft;

/* MOUSE DOWN */
slider.addEventListener("mousedown", (e) => {
    isDragging = true;

    slider.classList.add("dragging");

    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

/* MOUSE LEAVE */
slider.addEventListener("mouseleave", () => {
    isDragging = false;
    slider.classList.remove("dragging");
});

/* MOUSE UP */
slider.addEventListener("mouseup", () => {
    isDragging = false;
    slider.classList.remove("dragging");
});

/* MOUSE MOVE */
slider.addEventListener("mousemove", (e) => {

    if(!isDragging) return;

    e.preventDefault();

    const x = e.pageX - slider.offsetLeft;

    const walk = (x - startX) * 2;

    slider.scrollLeft = scrollLeft - walk;
});

/* ===== CONTACT FORM ALERT ===== */

const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", () => {

    const inputs = document.querySelectorAll(
        ".contact-container input, .contact-container textarea"
    );

    let isEmpty = false;

    inputs.forEach(input => {
        if(input.value.trim() === ""){
            isEmpty = true;
        }
    });

    if(isEmpty){
        alert("Please fill all fields.");
        return;
    }

    alert("Message submitted successfully.");

    /* CLEAR FIELDS */
    inputs.forEach(input => {
        input.value = "";
    });

});

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if(!menuToggle || !navLinks){
        console.log("Navbar elements not found");
        return;
    }

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

});

