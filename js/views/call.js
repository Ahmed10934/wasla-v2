/* One-to-one audio call screen, drawn from the owner's design.
 * It is a screen only: nothing places a real call yet, so the copy says so
 * instead of pretending. The timer is real and runs while the sheet is open. */
import { t } from "../i18n.js";
import { esc, icon, initials, gradientFor } from "../ui.js";

let timerId = null;
let overlay = null;

function clock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function closeCall() {
  if (timerId) { clearInterval(timerId); timerId = null; }
  if (overlay) { overlay.remove(); overlay = null; }
  document.body.classList.remove("calling");
}

export function openCall(name) {
  closeCall();
  const who = name || t("msgSomeone");
  overlay = document.createElement("div");
  overlay.className = "call-screen";
  overlay.innerHTML = `
    <div class="call-top">${icon("phone", "ic-sm")}</div>
    <div class="call-avatar avatar" style="background:${gradientFor(who)};--sz:96px;font-size:34px;">${esc(initials(who))}</div>
    <div class="call-name">${esc(who)}</div>
    <div class="call-state">${icon("lock", "ic-sm")}<span>${esc(t("callVoiceOnly"))}</span></div>
    <div class="call-timer" id="callTimer">0:00</div>
    <button class="call-end" type="button" id="callEnd">${esc(t("callEnd"))}</button>`;
  document.body.appendChild(overlay);
  document.body.classList.add("calling");
  const started = Date.now();
  const label = overlay.querySelector("#callTimer");
  timerId = setInterval(() => {
    const sec = Math.floor((Date.now() - started) / 1000);
    if (label) label.textContent = clock(sec);
  }, 1000);
  overlay.querySelector("#callEnd").addEventListener("click", closeCall);
  return overlay;
}
