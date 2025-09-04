const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

addTask.addEventListener("click", () => {
  if (taskInput.value.trim() !== "") {
    let li = document.createElement("li");
    li.textContent = taskInput.value;
    taskList.appendChild(li);
    taskInput.value = "";
  }
});

// Register service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("Service Worker Registered"));
}
// Dark Mode Toggle
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Show Today’s Date
document.getElementById("date").textContent = new Date().toDateString();

// Fetch Quote of the Day
async function loadQuote() {
  try {
    let res = await fetch("https://api.quotable.io/random");
    let data = await res.json();
    document.getElementById("quote").textContent = `"${data.content}" — ${data.author}`;
  } catch {
    document.getElementById("quote").textContent = "⚠️ Failed to load quote (offline?)";
  }
}
loadQuote();
