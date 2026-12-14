const planButtons = document.querySelectorAll(".pick-plan");
const planInput = document.getElementById("cPlan");
const clientForm = document.getElementById("clientForm");
const cMsg = document.getElementById("cMsg");
const sForm = document.getElementById("sForm");
const sMsg = document.getElementById("sMsg");

planButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    planInput.value = btn.dataset.plan;
    document.getElementById("book").scrollIntoView({ behavior: "smooth" });
  });
});

clientForm.addEventListener("submit", (e) => {
  e.preventDefault();
  cMsg.textContent = "Request submit ho gayi! Instagram (@batuk_live_official), Snapchat (aham_batuklive) ya Telegram (@Aham2345) par jald contact kiya jayega.";
  const currentPlan = planInput.value;
  clientForm.reset();
  planInput.value = currentPlan;
});

sForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sMsg.textContent = "Streamer request submit ho gayi! Hum jald sampark karenge.";
  sForm.reset();
});