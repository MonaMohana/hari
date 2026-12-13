const clock = document.querySelector("#clock");
const lastUpdated = document.querySelector("#last-updated");
const footerSync = document.querySelector("#footer-sync");
const toast = document.querySelector("#toast");
const pumpToggle = document.querySelector("#pump-toggle");
const pumpButtonLabel = document.querySelector("#pump-button-label");
const pumpStatus = document.querySelector("#pump-status");
const runningPill = document.querySelector("#running-pill");
const acknowledgeButton = document.querySelector("#acknowledge-button");
const alarmCount = document.querySelector("#nav-alarm-count");
const alarmSummary = document.querySelector("#alarm-summary");
const alarmPanel = document.querySelector(".alarm-panel");
const sampleAlarm = document.querySelector("#sample-alarm");
const processPanel = document.querySelector(".process-panel");
const flowValue = document.querySelector("#flow-value");
const statusHeading = document.querySelector(".status-text strong");
const statusDescription = document.querySelector(".status-text span");
const currentDate = document.querySelector("#current-date");

let pumpIsRunning = true;
let toastTimeout;

function updateClock() {
  clock.textContent = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

function markUpdated() {
  const now = new Date();
  const time = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now);
  lastUpdated.textContent = time;
  footerSync.textContent = time;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function togglePump() {
  pumpIsRunning = !pumpIsRunning;
  const state = pumpIsRunning ? "Running" : "Stopped";
  flowValue.textContent = pumpIsRunning ? "248" : "0";
  processPanel.classList.toggle("flow-stopped", !pumpIsRunning);
  statusHeading.textContent = pumpIsRunning
    ? "Plant is stable · one item to review"
    : "Pump stopped · demo process paused";
  statusDescription.textContent = pumpIsRunning
    ? "Critical systems are within expected parameters."
    : "Start the pump to resume simulated water flow.";
  pumpStatus.textContent = state;
  runningPill.querySelector("span").textContent = state;
  runningPill.style.color = pumpIsRunning ? "#438d70" : "#b36e49";
  runningPill.style.background = pumpIsRunning ? "#eff8f3" : "#fff3eb";
  runningPill.querySelector("i").style.background = pumpIsRunning ? "#45c993" : "#e99a5c";
  pumpButtonLabel.textContent = pumpIsRunning ? "Stop pump" : "Start pump";
  pumpToggle.classList.toggle("start", !pumpIsRunning);
  pumpToggle.setAttribute("aria-pressed", String(pumpIsRunning));
  pumpToggle.querySelector(".control-button-icon").textContent = pumpIsRunning ? "Ⅱ" : "▶";
  markUpdated();
  showToast(`Intake pump P-01 ${state.toLowerCase()} in simulation.`);
}

function acknowledgeAlarm() {
  if (!sampleAlarm) return;
  sampleAlarm.remove();
  alarmCount.textContent = "0";
  alarmCount.hidden = true;
  alarmSummary.textContent = "All clear · no action needed";
  alarmPanel.classList.add("all-clear");
  acknowledgeButton.disabled = true;
  acknowledgeButton.textContent = "All active alarms acknowledged";
  acknowledgeButton.style.color = "#56866f";
  acknowledgeButton.style.borderColor = "#d8eadf";
  acknowledgeButton.style.background = "#f3faf6";
  markUpdated();
  showToast("Demo alarm acknowledged.");
}

updateClock();
setInterval(updateClock, 1000);
currentDate.textContent = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
}).format(new Date()).toUpperCase();

pumpToggle.addEventListener("click", togglePump);
acknowledgeButton.addEventListener("click", acknowledgeAlarm);
document.querySelector("#refresh-button").addEventListener("click", () => {
  markUpdated();
  showToast("Simulated readings refreshed.");
});

document.querySelectorAll("[data-nav]").forEach((button) => {
  button.addEventListener("click", () => {
    const section = button.dataset.nav;
    showToast(`${section[0].toUpperCase()}${section.slice(1)} overview is shown on this demo page.`);
  });
});

document.querySelectorAll(".nav-item").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.remove("active");
      item.removeAttribute("aria-current");
    });
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  });
});
