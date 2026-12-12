// Lets the CSS know JavaScript is running
document.documentElement.classList.add("js");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover)").matches;

/* ========== RECOMMENDATIONS ========== */
const popup = document.getElementById("popup");
const textBox = document.getElementById("new_recommendation");
const counter = document.getElementById("counter");

function showPopup() {
    popup.classList.add("show");
    document.getElementById("popup_close").focus();
    launchConfetti();
}

function closePopup() {
    popup.classList.remove("show");
}

function addRecommendation() {
    const text = textBox.value.trim();

    // Shake the box if it is empty
    if (text === "") {
        textBox.classList.remove("shake");
        void textBox.offsetWidth; // restarts the animation
        textBox.classList.add("shake");
        textBox.focus();
        return;
    }

    const card = document.createElement("div");
    card.className = "recommendation card new";
    // textContent (not innerHTML) stops visitors from injecting HTML or scripts
    card.textContent = '"' + text + '"';
    document.getElementById("all_recommendations").appendChild(card);

    textBox.value = "";
    counter.textContent = "0 / 300";
    showPopup();
}

textBox.addEventListener("input", () => {
    counter.textContent = textBox.value.length + " / 300";
});
document.getElementById("popup_close").addEventListener("click", closePopup);
popup.addEventListener("click", (e) => { if (e.target === popup) closePopup(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePopup(); });

function launchConfetti() {
    if (reduceMotion) return;
    const colors = ["#a93bff", "#ff5fa2", "#3be8ff", "#ffe082"];

    for (let i = 0; i < 80; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti";
        piece.style.background = colors[i % colors.length];
        piece.style.left = "50%";
        piece.style.top = "45%";
        document.body.appendChild(piece);

        const x = (Math.random() - 0.5) * window.innerWidth * 0.9;
        const y = (Math.random() - 0.7) * window.innerHeight;

        piece.animate([
            { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
            { transform: `translate(${x}px, ${y}px) rotate(${Math.random() * 720}deg)`, opacity: 1, offset: 0.6 },
            { transform: `translate(${x}px, ${y + 250}px) rotate(900deg)`, opacity: 0 }
        ], { duration: 1500 + Math.random() * 900, easing: "ease-out" })
            .onfinish = () => piece.remove();
    }
}

/* ========== THEME (remembers your choice) ========== */
const root = document.documentElement;
try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
} catch (e) { /* storage unavailable */ }

document.getElementById("theme_btn").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

/* ========== MOBILE MENU ========== */
const menuBtn = document.getElementById("menu_btn");
const menu = document.getElementById("topmenu");

function setMenu(open) {
    menu.classList.toggle("open", open);
    menuBtn.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", () => setMenu(false));

/* ========== SCROLL: progress bar, home button, active link ========== */
const links = [...menu.querySelectorAll("a")];

function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById("progress").style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    document.getElementById("home_btn").classList.toggle("show", window.scrollY > 400);

    let current = "";
    document.querySelectorAll("section").forEach((section) => {
        if (section.getBoundingClientRect().top < window.innerHeight / 2) current = section.id;
    });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ========== SCROLL REVEAL AND COUNTERS ========== */
function countUp(el) {
    const target = Number(el.dataset.count);
    let value = 0;
    el.textContent = value;
    const timer = setInterval(() => {
        el.textContent = ++value;
        if (value >= target) clearInterval(timer);
    }, 1000 / target);
}

const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((entry, i) => {
        const el = entry.target;
        el.style.transitionDelay = i * 80 + "ms";
        el.classList.add("visible");
        const number = el.querySelector("[data-count]");
        if (number && !reduceMotion) countUp(number);
        setTimeout(() => (el.style.transitionDelay = ""), 1200);
        observer.unobserve(el);
    });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ========== PROJECT FILTER ========== */
const filters = document.querySelectorAll(".filter");
filters.forEach((button) => {
    button.addEventListener("click", () => {
        filters.forEach((b) => b.classList.toggle("active", b === button));

        document.querySelectorAll(".project-card").forEach((card) => {
            const show = button.dataset.filter === "all" ||
                card.dataset.tags.split(" ").includes(button.dataset.filter);
            card.classList.toggle("hidden", !show);
            if (show) {
                card.classList.add("visible");
                if (!reduceMotion) {
                    card.animate([{ opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1 }], { duration: 400, easing: "ease-out" });
                }
            }
        });
    });
});

/* ========== 3D TILT AND MAGNETIC BUTTONS ========== */
if (canHover && !reduceMotion) {
    document.querySelectorAll(".tilt").forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const box = card.getBoundingClientRect();
            const x = e.clientX - box.left;
            const y = e.clientY - box.top;
            card.style.setProperty("--x", x + "px");
            card.style.setProperty("--y", y + "px");
            const rotateY = (x / box.width - 0.5) * 9;
            const rotateX = (0.5 - y / box.height) * 9;
            card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        card.addEventListener("mouseleave", () => (card.style.transform = ""));
    });

    document.querySelectorAll(".magnetic").forEach((button) => {
        button.addEventListener("mousemove", (e) => {
            const box = button.getBoundingClientRect();
            button.style.translate =
                `${(e.clientX - box.left - box.width / 2) * 0.2}px ${(e.clientY - box.top - box.height / 2) * 0.35}px`;
        });
        button.addEventListener("mouseleave", () => (button.style.translate = ""));
    });
}

/* ========== TYPING EFFECT ========== */
const roles = ["Software Developer", "Problem Solver", "Engineering Student", "Java Programmer"];
const typing = document.getElementById("typing");
let role = 0, letters = roles[0].length, deleting = true;

function type() {
    letters += deleting ? -1 : 1;
    typing.textContent = roles[role].slice(0, letters);
    let wait = deleting ? 45 : 90;

    if (!deleting && letters === roles[role].length) {
        deleting = true;
        wait = 1600;
    } else if (deleting && letters === 0) {
        deleting = false;
        role = (role + 1) % roles.length;
        wait = 300;
    }
    setTimeout(type, wait);
}
if (!reduceMotion) setTimeout(type, 1800);

/* ========== PARTICLE NETWORK IN THE HERO ========== */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
const mouse = { x: -999, y: -999 };
let dots = [];
let heroVisible = true;

function setupDots() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const count = Math.min(80, Math.floor(canvas.width / 18));
    dots = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5
    }));
}

function line(a, b, limit) {
    const distance = Math.hypot(a.x - b.x, a.y - b.y);
    if (distance > limit) return;
    ctx.strokeStyle = `rgba(169, 59, 255, ${(1 - distance / limit) * 0.5})`;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
}

function draw() {
    if (heroVisible) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        dots.forEach((d, i) => {
            d.x += d.vx;
            d.y += d.vy;
            if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
            if (d.y < 0 || d.y > canvas.height) d.vy *= -1;

            ctx.fillStyle = "rgba(169, 59, 255, 0.7)";
            ctx.beginPath();
            ctx.arc(d.x, d.y, 2, 0, Math.PI * 2);
            ctx.fill();

            for (let j = i + 1; j < dots.length; j++) line(d, dots[j], 120);
            line(d, mouse, 170);
        });
    }
    if (!reduceMotion) requestAnimationFrame(draw);
}

window.addEventListener("mousemove", (e) => {
    const box = canvas.getBoundingClientRect();
    mouse.x = e.clientX - box.left;
    mouse.y = e.clientY - box.top;
});
window.addEventListener("resize", () => { setupDots(); if (reduceMotion) draw(); });
new IntersectionObserver(([entry]) => (heroVisible = entry.isIntersecting)).observe(canvas);

setupDots();
draw();
