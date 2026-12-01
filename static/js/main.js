const progress = document.getElementById("scrollProgress");
const glow = document.getElementById("cursorGlow");
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateScrollProgress() {
  if (!progress) return;

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progressPercent =
    scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  progress.style.width = `${progressPercent}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

if (glow) {
  window.addEventListener("pointermove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  });
}

if (menuToggle && nav) {
  const closeMenu = () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

const roleElement = document.getElementById("typedRole");
if (roleElement && !reducedMotion) {
  const roles = [
    "Python applications",
    "full stack experiences",
    "useful digital products",
  ];
  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeRole() {
    const currentRole = roles[roleIndex];
    roleElement.textContent = currentRole.slice(0, characterIndex);

    if (!deleting && characterIndex < currentRole.length) {
      characterIndex += 1;
      window.setTimeout(typeRole, 75);
      return;
    }

    if (deleting && characterIndex > 0) {
      characterIndex -= 1;
      window.setTimeout(typeRole, 35);
      return;
    }

    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    window.setTimeout(typeRole, deleting ? 1300 : 250);
  }

  typeRole();
}

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const status = document.getElementById("formStatus");
    const emailLink = document.querySelector(".email-link");
    const recipient = emailLink?.getAttribute("href")?.replace(/^mailto:/i, "");

    if (!status || !recipient || recipient === "your.email@example.com") {
      if (status) {
        status.textContent =
          "Please add your real email address to the contact link before using this form.";
      }
      return;
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`,
    );

    status.textContent = "Opening your email app...";
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
}
