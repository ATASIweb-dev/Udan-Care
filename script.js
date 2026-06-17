const themeToggle = document.querySelector("#themeToggle");
const toggleIcon = document.querySelector(".toggle-icon");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  toggleIcon.textContent = "L";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  toggleIcon.textContent = isDark ? "L" : "D";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

const revealItems = document.querySelectorAll(".section, .impact-strip");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item) => {
  item.classList.add("reveal");
  revealObserver.observe(item);
});

document.querySelector(".donation-form").addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Thanks! Connect this form to your backend or Google Form when you are ready.");
});
