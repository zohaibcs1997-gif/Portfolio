// Your WhatsApp number: country code first, no "+" or spaces.
const WHATSAPP = "923315311398";

const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

// WhatsApp buttons open with a ready-written message.
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.wa);
  a.target = "_blank";
  a.rel = "noopener";
});

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", nav.classList.toggle("open"));
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// "Enroll" buttons pre-fill the form.
const form = document.getElementById("form");
document.querySelectorAll("[data-course]").forEach((a) =>
  a.addEventListener("click", () => (form.elements.course.value = a.dataset.course))
);
document.querySelectorAll("[data-format]").forEach((a) =>
  a.addEventListener("click", () => (form.elements.format.value = a.dataset.format))
);

// Send the enrollment to WhatsApp.
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const lines = [
    "Hello Sir Zohaib, I want to enroll.",
    `Name: ${d.name}`,
    `Course: ${d.course}`,
    `Class type: ${d.format}`,
  ];
  if (d.time) lines.push(`Preferred time: ${d.time}`);
  if (d.message) lines.push(`Message: ${d.message}`);
  const url = waLink(lines.join("\n"));
  if (!window.open(url, "_blank")) window.location.href = url;
});

// Trace table lesson. Each step: [code line, Count, Total, OUTPUT, explanation]
const steps = [[0, "", "0", "", "Total starts at 0."]];
let total = 0;
for (let count = 1; count <= 4; count++) {
  steps.push([1, String(count), "", "", `The loop sets Count to ${count}.`]);
  steps.push([2, "", String(total + count), "", `Total becomes ${total} + ${count} = ${total + count}.`]);
  total += count;
}
steps.push([4, "", "", String(total), `The loop has finished, so the program outputs ${total}.`]);

const rows = document.getElementById("rows");
const codeLines = document.querySelectorAll("#code li");
const explain = document.getElementById("explain");
const stepBtn = document.getElementById("step");
let next = 0;

function addRow() {
  const tr = rows.insertRow();
  for (let i = 0; i < 3; i++) tr.insertCell();
}

function reset() {
  rows.innerHTML = "";
  for (let i = 0; i < 6; i++) addRow();
  codeLines.forEach((li) => li.classList.remove("on"));
  explain.textContent = "Nothing has run yet.";
  stepBtn.textContent = "Run next line";
  next = 0;
}

stepBtn.addEventListener("click", () => {
  if (next === steps.length) return reset();
  const [line, count, tot, out, text] = steps[next];
  // Row 0 is the starting value, rows 1-4 are loop passes, row 5 is the output.
  const row = next === 0 ? 0 : next === steps.length - 1 ? 5 : Math.ceil(next / 2);
  [count, tot, out].forEach((v, i) => { if (v) rows.rows[row].cells[i].textContent = v; });
  codeLines.forEach((li, i) => li.classList.toggle("on", i === line));
  explain.textContent = text;
  next++;
  if (next === steps.length) stepBtn.textContent = "Start again";
});

reset();
document.getElementById("year").textContent = new Date().getFullYear();
