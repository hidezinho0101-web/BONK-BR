const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let width = 0;
let height = 0;

const colors = [
    "rgba(155,92,255,",
    "rgba(66,200,255,",
    "rgba(255,79,163,"
];

function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const amount = Math.min(65, Math.floor(width / 18));

    particles = Array.from({ length: amount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: (Math.random() - 0.5) * 0.35,
        alpha: Math.random() * 0.5 + 0.15,
        color: colors[Math.floor(Math.random() * colors.length)]
    }));
}

function animateParticles() {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = p.color + "0.7)";
        ctx.fill();
    }

    requestAnimationFrame(animateParticles);
}

resizeCanvas();
animateParticles();

window.addEventListener("resize", resizeCanvas);

// Brilho que acompanha o mouse
const glow = document.querySelector(".cursor-glow");

window.addEventListener("pointermove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
});

// Animação de entrada durante a rolagem
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach((element, index) => {
    element.style.transitionDelay = `${(index % 4) * 100}ms`;
    observer.observe(element);
});

// Menu para celular
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const opened = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
    menuToggle.textContent = opened ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Fecha menu com Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

/* Interacoes extras: tilt, cursor e impacto nos cliques */
document.querySelectorAll(".feature-card").forEach(card=>{
 card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;card.style.setProperty("--mx",x+"px");card.style.setProperty("--my",y+"px");if(e.pointerType!=="touch"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const rx=((y/r.height)-.5)*-3,ry=((x/r.width)-.5)*3;card.style.transform="translateY(-5px) perspective(700px) rotateX("+rx+"deg) rotateY("+ry+"deg)"}});
 card.addEventListener("pointerleave",()=>{card.style.transform=""});
});
function bonkClickBurst(x,y){const ring=document.createElement("span");ring.className="click-ripple";ring.style.left=x+"px";ring.style.top=y+"px";document.body.append(ring);ring.addEventListener("animationend",()=>ring.remove(),{once:true});for(let i=0;i<7;i++){const dot=document.createElement("i");dot.className="click-spark";dot.style.left=x+"px";dot.style.top=y+"px";const a=Math.PI*2*i/7,d=22+Math.random()*20;dot.style.setProperty("--dx",Math.cos(a)*d+"px");dot.style.setProperty("--dy",Math.sin(a)*d+"px");document.body.append(dot);dot.addEventListener("animationend",()=>dot.remove(),{once:true})}}
document.addEventListener("pointerdown",e=>{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)bonkClickBurst(e.clientX,e.clientY)});
