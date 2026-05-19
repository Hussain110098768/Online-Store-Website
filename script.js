const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");
const links = document.querySelectorAll(".nav-menu a");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

links.forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    });
  });
}

document.querySelectorAll(".cart-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.closest(".product-card").querySelector("h3").textContent;
    button.textContent = "Added";
    button.disabled = true;
    button.setAttribute("aria-label", `${product} added to cart`);
  });
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const topic = document.querySelector("#topic").value;
    const message = document.querySelector("#message").value.trim();
    const subject = encodeURIComponent(`Northline Store Contact: ${topic}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=support@northlinestore.example&su=${subject}&body=${body}`;

    formStatus.textContent = "Opening Gmail with your message ready to send.";
    window.open(gmailUrl, "_blank");
  });
}