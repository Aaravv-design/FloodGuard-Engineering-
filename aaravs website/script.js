/* ==========================================================
   FloodGuard Engineering
   script.js — Part 1
========================================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 2200);

});

/* ==========================================================
   SCROLL REVEAL
========================================================== */

const revealElements = document.querySelectorAll(
    ".glass-card, .section-title, .hero-content"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

revealElements.forEach(element => {

    element.classList.add("fade-up");

    revealObserver.observe(element);

});

/* ==========================================================
   STATISTICS COUNTER
========================================================== */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = Number(counter.dataset.target);

        let value = 0;

        const increment = Math.max(1, Math.ceil(target / 100));

        const timer = setInterval(() => {

            value += increment;

            if (value >= target) {

                value = target;

                clearInterval(timer);

            }

            counter.textContent = value;

        }, 20);

        counterObserver.unobserve(counter);

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/* ==========================================================
   MOBILE MENU
========================================================== */

const mobileToggle = document.querySelector(".mobile-toggle");
const navLinks = document.querySelector(".nav-links");

if (mobileToggle) {

    mobileToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}
/* ==========================================================
   FLOOD SIMULATION
========================================================== */

const startButton = document.getElementById("startSimulation");
const resetButton = document.getElementById("resetSimulation");

const rainLayer = document.getElementById("rainLayer");
const lightning = document.getElementById("lightning");
const barrier = document.getElementById("barrier");
const water = document.getElementById("water");

const waterIndicator = document.getElementById("waterIndicator");
const waterValue = document.getElementById("waterValue");

const barrierStatus = document.getElementById("barrierStatus");
const houseStatus = document.getElementById("houseStatus");
const alertStatus = document.getElementById("alertStatus");

let simulationRunning = false;
let waterLevel = 0;
let interval;

/* ---------- Lightning ---------- */

function flashLightning(){

    lightning.classList.add("flash");

    setTimeout(()=>{

        lightning.classList.remove("flash");

    },350);

}

/* ---------- Reset ---------- */

function resetSimulation(){

    simulationRunning = false;

    clearInterval(interval);

    waterLevel = 0;

    rainLayer.classList.remove("active");

    water.classList.remove("active");

    barrier.classList.remove("active");

    waterIndicator.style.width="0%";

    waterValue.textContent="0%";

    barrierStatus.textContent="READY";
    barrierStatus.className="status safe";

    houseStatus.textContent="SAFE";
    houseStatus.className="status safe";

    alertStatus.textContent="NORMAL";
    alertStatus.className="status normal";

}

/* ---------- Start ---------- */

function startSimulation(){

    if(simulationRunning) return;

    simulationRunning=true;

    rainLayer.classList.add("active");

    barrierStatus.textContent="DEPLOYING";

    setTimeout(()=>{

        barrier.classList.add("active");

        barrierStatus.textContent="SEALED";

    },1500);

    setTimeout(()=>{

        water.classList.add("active");

    },1800);

    interval=setInterval(()=>{

        waterLevel+=2;

        if(waterLevel>100){

            waterLevel=100;

        }

        waterIndicator.style.width=waterLevel+"%";
        waterValue.textContent=waterLevel+"%";

        if(waterLevel>=25){

            alertStatus.textContent="WATCH";
            alertStatus.className="status normal";

        }

        if(waterLevel>=60){

            alertStatus.textContent="WARNING";
            alertStatus.className="status danger";

        }

        if(waterLevel>=90){

            barrierStatus.textContent="SEALED";
            barrierStatus.className="status safe";

            houseStatus.textContent="PROTECTED";
            houseStatus.className="status safe";

            clearInterval(interval);

        }

    },180);

    const lightningLoop=setInterval(()=>{

        if(!simulationRunning){

            clearInterval(lightningLoop);

            return;

        }

        flashLightning();

    },2800);

}

/* ---------- Events ---------- */

if(startButton){

    startButton.addEventListener("click",startSimulation);

}

if(resetButton){

    resetButton.addEventListener("click",resetSimulation);

}

/* ---------- Navigation ---------- */

document.querySelectorAll('a[href^="#"]').forEach(link=>{

    link.addEventListener("click",e=>{

        e.preventDefault();

        const target=document.querySelector(link.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});