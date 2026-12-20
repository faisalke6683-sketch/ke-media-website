// KE MEDIA website settings
// Replace these placeholders with official business contact details before publishing.
const KE_MEDIA_CONFIG = {
  email: "YOUR_OFFICIAL_EMAIL kefaisalkuttiadi@gmail.com",
  whatsapp: "" // Add country code and number, digits only, e.g. +96891615539
};

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("quoteForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("KE MEDIA website enquiry — " + (data.get("business") || data.get("name")));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\n" +
    "Business: " + data.get("business") + "\n" +
    "Contact: " + data.get("reply") + "\n" +
    "Service: " + data.get("service") + "\n\n" +
    "Project details:\n" + data.get("message")
  );
  const status = document.getElementById("formStatus");
  if (!KE_MEDIA_CONFIG.email || KE_MEDIA_CONFIG.email.includes("YOUR_OFFICIAL_EMAIL")) {
    status.textContent = "Website demo: please add your official email address in script.js before publishing.";
    return;
  }
  window.location.href = `mailto:${KE_MEDIA_CONFIG.email}?subject=${subject}&body=${body}`;
  status.textContent = "Your email app should open with the enquiry prepared.";
});
