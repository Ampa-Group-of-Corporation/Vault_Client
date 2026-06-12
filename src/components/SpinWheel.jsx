import React, { useState, useRef, useEffect, useCallback } from "react";
import spinImg from "../components/assets/Images/logo.png";
import SubmitButton from "./Buttons/SubmitButton";
import { bg_color, font3 } from "../utills/style";
import confetti from "canvas-confetti";
import { useFlash } from "../middleware/FlashContext";
import { toast } from "react-toastify";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.sw-root {
  background: rgb(68 64 120 / 39%);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  width: 100%;
  height: auto;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem 1rem;
}

/* ── Header ── */
.sw-header {
  width: 100%;
  max-width: 980px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #fff;
  padding-bottom: 0.75rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 8px;
}

.sw-app-name {
  font-family:'Garet', Garet;
  font-size: clamp(22px, 5vw, 30px);
  letter-spacing: 5px;
  color: #fff;
  line-height: 1;
}

/* ── Layout ── */
.sw-layout {
  width: 100%;
  max-width: 980px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2rem;
  align-items: center;
}

/* ── Wheel Side ── */
.sw-wheel-side {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sw-wheel-wrap {
  position: relative;
  width: min(380px, 80vw);
  height: min(380px, 80vw);
  flex-shrink: 0;
}

.sw-canvas {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 10px solid #7d726c;
  box-shadow: 0 0 0 3px #555, 0 8px 40px rgba(0,0,0,0.7);
}

.sw-logo-center {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  z-index: 15;
  width: 54px; height: 54px;
  border-radius: 50%;
  overflow: hidden;
  pointer-events: none;
  user-select: none;
}

.sw-logo-center img {
  width: 100%; height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

/* ── Controls (arrow + spin button) ── */
.sw-controls {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.sw-arrow {
  width: 0; height: 0;
  border-top: 12px solid transparent;
  border-bottom: 12px solid transparent;
  border-right: 20px solid #fff;
  flex-shrink: 0;
}

/* ── Right Panel ── */
.sw-panel {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  min-width: 0;
}

.sw-label {
  font-family:'Garet', Garet;
  font-size: 13px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #fff;
}

/* ── Placeholder ── */
.sw-placeholder {
  border: 1px dashed #fff;
  padding: 2rem 1.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.sw-placeholder-ring {
  width: 50px; height: 50px;
  border: 1.5px dashed #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sw-placeholder-text {
  font-family: 'Cambria', Cambria;
  font-size: 9px;
  letter-spacing: 2px;
  color: #fff;
  text-transform: uppercase;
  line-height: 2;
}

/* ── Spinning ── */
.sw-spinning {
  border: 1px solid #fff;
  padding: 2rem 1.5rem;
  text-align: center;
}

.sw-spin-label {
  font-family: 'Montserrat', Montserrat;
  font-size: 22px;
  letter-spacing: 6px;
  color: #fff;
  animation: blink .7s ease-in-out infinite alternate;
}

.sw-spin-dots {
  font-family: 'Montserrat', Montserrat;
  font-size: 9px;
  letter-spacing: 3px;
  color: #fff;
  margin-top: 8px;
  text-transform: uppercase;
}

@keyframes blink { from { opacity: .25; } to { opacity: 1; } }

/* ── Winner Card ── */
.sw-winner-card {
  border: 1px solid #fff;
  animation: slideUp .4s cubic-bezier(.22,1,.36,1);
  overflow: hidden;
  background: #2c3d74;
  width: 100%;
  min-height: 338px;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

.sw-card-bar {
  background: #fff;
  color: #000;
  padding: 8px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sw-card-bar-title {
  font-family: 'Cambria', Cambria;
  font-size: 13px;
  letter-spacing: 3px;
}

.sw-card-body { padding: 1rem; }

.sw-name-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #aea4a4;
}

.sw-avatar {
  width: 48px; height: 48px;
  border: 1.5px solid #7d726c;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Cambria', Cambria;
  font-size: 23px;
  color: #fff;
  background: #1a1a2e;
  flex-shrink: 0;
  letter-spacing: 1px;
}

.sw-winner-name {
  font-family: 'Cambria', Cambria;
  font-size: clamp(18px, 3vw, 25px);
  letter-spacing: 3px;
  color: #fff;  
  line-height: 1.05;
  word-break: break-word;
  text-transform: uppercase;
}

.sw-winner-lot {
  font-family: 'Cambria', Cambria;
  font-size: 11px;
  color: #ffffff;
  margin-top: 4px;
  letter-spacing: 2px;
  font-weight: 600;
  text-transform: uppercase;
  margin-left: 3px;
}

.sw-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 16px;
}

.sw-field { display: flex; flex-direction: column; gap: 3px; }

.sw-field-key {
  font-family: 'Cambria', Cambria;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 2px;
  margin: 0px 0px 1px;
}

.sw-field-val {
  font-size: 12px;
  font-weight: 500;
  color: #fff;
  word-break: break-word;
}

.sw-field-val.mono {
  font-family: 'Cambria', Cambria;
  font-size: 12px;
  color: #fff;
}

.sw-ss-link {
  font-family: 'Cambria', Cambria;
  font-size: 10px;
  color: #90caf9;
  cursor: pointer;
  background: none;
  border: none;
  padding: 0;
  text-align: left;
  letter-spacing: 0.5px;
}
.sw-ss-link:hover { color: #bbdefb; }

.sw-screenshot-loading {
  font-family: 'Cambria', Cambria;
  font-size: 9px;
  letter-spacing: 2px;
  color: rgba(255,255,255,0.5);
  text-transform: uppercase;
  animation: blink .7s ease-in-out infinite alternate;
}

.sw-card-footer {
  padding: 14px 16px;
  border-top: 1px solid #aea4a4;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 100%;
  margin-top: 10px;
}

.sw-submit-btn {
  font-family: 'Cambria', Cambria;
  font-size: 11px;
  letter-spacing: 2.5px;
  padding: 10px 16px;
  border: none;
  background: #fff;
  color: #000;
  cursor: pointer;
  text-transform: uppercase;
  transition: opacity .15s, transform .12s;
  white-space: nowrap;
}
.sw-submit-btn:hover { opacity: 0.85; }
.sw-submit-btn:active { transform: scale(0.96); }

/* ── Preview Modal ── */
.sw-preview-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100vw; height: 100vh;
  background: rgba(0,0,0,0.88);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  animation: fadeIn .2s ease;
  padding: 1rem;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

.sw-preview-box {
  position: relative;
  width: 100%;
  max-width: 90vw;
  max-height: 90vh;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.8);
  display: flex;
  flex-direction: column;
}

.sw-preview-box img {
  display: block;
  width: 100%;
  max-height: 75vh;
  object-fit: contain;
  flex: 1;
}

.sw-preview-close {
  position: absolute;
  top: 8px; right: 8px;
  width: 30px; height: 30px;
  background: rgba(0,0,0,0.75);
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 50%;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background .15s;
  z-index: 10;
}
.sw-preview-close:hover { background: rgba(220,0,0,0.7); }

.sw-preview-footer {
  background: rgba(10,10,30,0.95);
  padding: 10px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid rgba(255,255,255,0.1);
  flex-shrink: 0;
  flex-wrap: wrap;
  gap: 8px;
}

.sw-preview-title {
  font-family: 'DM Mono', monospace;
  font-size: 9px;
  letter-spacing: 2px;
  color: rgba(255,255,255,0.5);
  text-transform: uppercase;
}

.sw-preview-download {
  font-family: 'DM Mono', monospace;
  font-size: 9px;
  letter-spacing: 2px;
  text-transform: uppercase;
  background: none;
  border: 1px solid rgba(255,255,255,0.3);
  color: #fff;
  padding: 5px 12px;
  cursor: pointer;
  border-radius: 2px;
  transition: background .15s;
  text-decoration: none;
  display: inline-block;
}
.sw-preview-download:hover { background: rgba(255,255,255,0.12); }

/* ════════════════════════════════
   TABLET  (≤ 768px)
════════════════════════════════ */
@media (max-width: 768px) {
  .sw-root {
    padding: 1rem 0.75rem;
    justify-content: flex-start;
    height: 80vh;
    overflow-y: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .sw-root::-webkit-scrollbar {
    display: none;
  }

  .sw-layout {
    grid-template-columns: 1fr;
    gap: 1.25rem;
    justify-items: center;
  }

  .sw-wheel-side {
    flex-direction: row;
    align-items: center;
    gap: 12px;
  }

  .sw-wheel-wrap {
    width: min(320px, 78vw);
    height: min(320px, 78vw);
  }

  .sw-controls {
    flex-direction: row;
    justify-content: center;
    gap: 12px;
  }

  .sw-panel {
    width: 100%;
    max-width: 480px;
  }

  .sw-winner-card {
    width: 100%;
  }

  .sw-fields {
    grid-template-columns: 1fr 1fr;
    gap: 8px 12px;
  }
}

/* ════════════════════════════════
   MOBILE  (≤ 480px)
════════════════════════════════ */
@media (max-width: 480px) {

 .sw-wheel-side {
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 8px;
  }

  .sw-root {
    padding: 0.875rem 0.625rem;
  }

  .sw-header {
    margin-bottom: 1rem;
    padding-bottom: 0.625rem;
  }

  .sw-app-name {
    font-size: 22px;
    letter-spacing: 3px;
  }

  .sw-wheel-wrap {
    width: clamp(260px, 76vw, 280px);
    height: clamp(260px, 76vw, 280px);
  }

  .sw-logo-center {
    width: 44px;
    height: 44px;
  }

  .sw-canvas {
    border-width: 8px;
  }

  .sw-controls {
    gap: 10px;
  }

  .sw-arrow {
    border-top-width: 10px;
    border-bottom-width: 10px;
    border-right-width: 16px;
  }

  .sw-label {
    font-size: 11px;
    letter-spacing: 2px;
  }

  .sw-placeholder {
    padding: 1.5rem 1rem;
  }

  .sw-placeholder-text {
    font-size: 8px;
  }

  .sw-spinning {
    padding: 1.5rem 1rem;
  }

  .sw-spin-label {
    font-size: 18px;
    letter-spacing: 4px;
  }

  .sw-card-bar-title {
    font-size: 11px;
    letter-spacing: 2px;
  }

  .sw-card-body {
    padding: 0.875rem;
  }

  .sw-avatar {
    width: 40px;
    height: 40px;
    font-size: 14px;
  }

  .sw-winner-name {
    font-size: 16px;
    letter-spacing: 1px;
  }

  .sw-winner-lot {
    font-size: 8px;
  }

  .sw-fields {
    grid-template-columns: 1fr 1fr;
    gap: 8px 10px;
  }

  .sw-field-key {
    font-size: 13px;
    letter-spacing: 1.5px;
  }

  .sw-field-val {
    font-size: 11px;
  }

  .sw-field-val.mono {
    font-size: 10px;
  }

  .sw-card-footer {
    padding: 10px 12px;
  }

  .sw-submit-btn {
    font-size: 10px;
    padding: 8px 14px;
    letter-spacing: 2px;
  }

  .sw-preview-overlay {
    padding: 0.5rem;
  }

  .sw-preview-footer {
    padding: 8px 10px;
  }

  .sw-preview-title {
    font-size: 8px;
  }

  .sw-preview-download {
    font-size: 8px;
    padding: 4px 10px;
  }
}

@media (max-width: 360px) {

  .sw-root {
    padding: 10px 8px 16px; 
  }

  .sw-wheel-side {
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 8px;
  }

  .sw-wheel-wrap {
    width: 240px;
    height: 240px;
  }

  .sw-controls {
    flex-direction: row;
    gap: 6px;
  }
}
`;

window.logoImage = new Image();
window.logoImage.src = spinImg;
window.logoImage.crossOrigin = "anonymous";

function renderWheel(canvas, employees, angle, highlightIdx) {
  const ctx = canvas.getContext("2d");
  const S = canvas.width;
  const cx = S / 2,
    cy = S / 2,
    r = S / 2 - 8;
  ctx.clearRect(0, 0, S, S);
  const n = employees.length;
  if (!n) return;
  const arc = (Math.PI * 2) / n;

  const TAU = Math.PI * 2;
  const normalizedAngle = ((angle % TAU) + TAU) % TAU;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(normalizedAngle);
  ctx.translate(-cx, -cy);

  for (let i = 0; i < n; i++) {
    const a0 = i * arc;
    const a1 = a0 + arc;
    const isWin = i === highlightIdx;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1);
    ctx.closePath();
    ctx.fillStyle = isWin ? "#7d726c" : "#2c3d74";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a0 + arc / 2);
    const lotNo = employees[i].lot_no;
    const lotFontSize =
      n > 60 ? 9 : n > 40 ? 11 : n > 20 ? 13 : n > 10 ? 25 : 25;
    ctx.font = `600 ${lotFontSize}px 'Cambria', Cambria`;
    ctx.fillStyle = isWin ? "#ffe" : "rgba(255,255,255,0.85)";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.9)";
    ctx.shadowBlur = 2;
    ctx.fillText(lotNo, r * 0.85, 0);
    ctx.restore();
  }

  for (let i = 0; i < n; i++) {
    const a = i * arc;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }

  ctx.restore();

  ctx.beginPath();
  ctx.arc(cx, cy, S * 0.1, 0, Math.PI * 2);
  ctx.fillStyle = "#1a1a2e";
  ctx.fill();

  if (window.logoImage && window.logoImage.complete) {
    const width = 135;
    const height = 100;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, width / 2, height / 2, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(
      window.logoImage,
      cx - width / 2,
      cy - height / 2,
      width,
      height,
    );
    ctx.restore();
  }
}

function loadHtml2Canvas() {
  return new Promise((resolve, reject) => {
    if (window.html2canvas) {
      resolve(window.html2canvas);
      return;
    }
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
    script.onload = () => resolve(window.html2canvas);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function SpinWheel({ userList, onClick, onClose }) {
  const [spinning, setSpinning] = useState(false);
  const [winnerIdx, setWinnerIdx] = useState(-1);
  const [screenshotUrl, setScreenshotUrl] = useState(null);
  const [capturing, setCapturing] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [spinCompleted, setSpinCompleted] = useState(false);

  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const angleRef = useRef(0);
  const rafRef = useRef(null);

  const { triggerFlash } = useFlash();

  // ── winner: prefer restored from localStorage if idx matches userList
  const winner =
    winnerIdx >= 0 && winnerIdx < userList.length ? userList[winnerIdx] : null;

  const redraw = useCallback(() => {
    if (canvasRef.current)
      renderWheel(canvasRef.current, userList, angleRef.current, winnerIdx);
  }, [winnerIdx, userList]);

  useEffect(() => {
    window.logoImage.onload = () => {
      redraw();
    };
  }, []);

  useEffect(() => {
    redraw();
  }, [redraw]);

  useEffect(
    () => () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  // ── Restore persisted spin state on mount ────────────────────────────────
  useEffect(() => {
    const alreadySpun = localStorage.getItem("spin_completed");
    if (alreadySpun !== "true") return;

    const savedIdx = localStorage.getItem("spin_winner_idx");
    const savedSS = localStorage.getItem("spin_winner_ss");

    setSpinCompleted(true);

    if (savedIdx !== null) {
      const idx = parseInt(savedIdx, 10);
      setWinnerIdx(idx);

      // Restore wheel angle so it points at winner segment
      const n = userList.length;
      if (n > 0) {
        const arc = (Math.PI * 2) / n;
        const TAU = Math.PI * 2;
        const targetAngle = (TAU - (idx * arc + arc / 2)) % TAU;
        angleRef.current = targetAngle;
        // redraw after angle is set
        if (canvasRef.current) {
          renderWheel(canvasRef.current, userList, targetAngle, idx);
        }
      }
    }

    if (savedSS) {
      setScreenshotUrl(savedSS);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userList]);

  // ESC → close preview
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setPreviewOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // ── Screenshot ───────────────────────────────────────────────────────────
  const takeScreenshot = async () => {
    if (!rootRef.current) return;
    try {
      setCapturing(true);
      const html2canvas = await loadHtml2Canvas();
      await new Promise((r) => setTimeout(r, 600));
      const canvas = await html2canvas(rootRef.current, {
        scale: 1.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#1a1a2e",
        logging: false,
        width: rootRef.current.offsetWidth,
        height: rootRef.current.offsetHeight,
        windowWidth: document.documentElement.scrollWidth,
        windowHeight: document.documentElement.scrollHeight,
        scrollX: 0,
        scrollY: 0,
      });
      const dataUrl = canvas.toDataURL("image/png");
      setScreenshotUrl(dataUrl);

      // Persist screenshot
      try {
        localStorage.setItem("spin_winner_ss", dataUrl);
      } catch (e) {
        // localStorage quota exceeded for large base64 — ignore
        console.warn("Could not save screenshot to localStorage:", e);
      }
    } catch (err) {
      console.error("Screenshot failed:", err);
      setScreenshotUrl(null);
    } finally {
      setCapturing(false);
    }
  };

  const lastSpinTimeRef = useRef(0);

  // ── Spin ─────────────────────────────────────────────────────────────────
  const spin = () => {
    if (spinning || spinCompleted) return;

    const now = Date.now();
    if (now - lastSpinTimeRef.current < 100000) return;
    lastSpinTimeRef.current = now;

    setSpinning(true);
    setWinnerIdx(-1);
    setScreenshotUrl(null);
    setPreviewOpen(false);

    const n = userList.length;
    const arc = (Math.PI * 2) / n;
    const dest = Math.floor(Math.random() * n);
    const TAU = Math.PI * 2;

    const curNorm = ((angleRef.current % TAU) + TAU) % TAU;
    const targetAngle = (TAU - (dest * arc + arc / 2)) % TAU;

    let delta = targetAngle - curNorm;
    if (delta < 0) delta += TAU;
    if (delta < 0.3) delta += TAU;

    const extraTurns = 6 + Math.floor(Math.random() * 2);
    const totalDelta = extraTurns * TAU + delta;

    angleRef.current = curNorm;
    const a0 = curNorm;

    const duration = 9000 + Math.random() * 3000;
    const t0 = performance.now();

    const ease = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    let prevAngle = a0;

    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const calculated = a0 + totalDelta * ease(p);

      angleRef.current = Math.max(calculated, prevAngle);
      prevAngle = angleRef.current;

      renderWheel(canvasRef.current, userList, angleRef.current, -1);

      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      // Final — normalize
      angleRef.current = (((a0 + totalDelta) % TAU) + TAU) % TAU;
      renderWheel(canvasRef.current, userList, angleRef.current, dest);

      setWinnerIdx(dest);
      setSpinning(false);
      setSpinCompleted(true);

      // Persist spin result
      localStorage.setItem("spin_completed", "true");
      localStorage.setItem("spin_winner_idx", dest);
      localStorage.setItem("spin_winner_data", JSON.stringify(userList[dest]));

      confetti({
        particleCount: 200,
        spread: 360,
        origin: { x: 0.5, y: 0.5 },
        zIndex: 9999,
      });
      triggerFlash?.();
      setTimeout(() => takeScreenshot(), 800);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const initials = (name) =>
    name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const handleClick = () => {
    if (!winner) {
      toast.error("Please Select the Member Name!");
      return;
    }
    onClick({ winner, winner_ss_url: screenshotUrl }, "SPINNER_BASED");
  };

  return (
    <>
      <style>{css}</style>

      <div className="sw-root" ref={rootRef}>
        <div className="sw-header">
          <span className="sw-app-name">SPIN WHEEL</span>
          <button
            className="sw-preview-close"
            onClick={() => onClose(false)}
            style={{ visibility: capturing ? "hidden" : "visible" }}
          >
            ✕
          </button>
        </div>

        <div className="sw-layout">
          <div className="sw-wheel-side">
            <div className="sw-wheel-wrap">
              <canvas
                ref={canvasRef}
                className="sw-canvas"
                width={640}
                height={640}
              />
            </div>

            <div className="sw-controls">
              <div className="sw-arrow" />
              <SubmitButton
                text={
                  spinning
                    ? "SPINNING..."
                    : spinCompleted
                      ? "COMPLETED"
                      : "S P I N"
                }
                onClick={spin}
                buttonStyle={{
                  background: spinCompleted ? "#777" : bg_color,
                  fontFamily: font3,
                  letterSpacing: 1,
                  fontSize: 12,
                  padding: 8,
                  cursor: spinCompleted ? "not-allowed" : "pointer",
                  opacity: spinCompleted ? 0.6 : 1,
                }}
                disabled={spinCompleted || spinning}
              />
            </div>
          </div>

          <div className="sw-panel">
            <div className="sw-label">Winner Details</div>

            {/* Placeholder — not spinning, no winner yet */}
            {!spinning && !winner && (
              <div className="sw-placeholder">
                <div className="sw-placeholder-ring">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="#fff"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M12 6v6l4 2"
                      stroke="#fff"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="sw-placeholder-text">
                  Press SPIN to begin — winner will appear here
                </div>
              </div>
            )}

            {/* Spinning state */}
            {spinning && (
              <div className="sw-spinning">
                <div className="sw-spin-label">SPINNING</div>
                <div className="sw-spin-dots">picking your winner…</div>
              </div>
            )}

            {/* Winner card */}
            {!spinning && winner && (
              <div className="sw-winner-card">
                <div className="sw-card-bar">
                  <span className="sw-card-bar-title">
                    🏆 &nbsp;WINNER SELECTED
                  </span>
                </div>

                <div className="sw-card-body">
                  <div className="sw-name-row">
                    <div className="sw-avatar">
                      {initials(winner.full_name)}
                    </div>
                    <div>
                      <div className="sw-winner-name">{winner.full_name}</div>
                      <div className="sw-winner-lot">
                        Lot No: {winner.lot_no}
                      </div>
                    </div>
                  </div>

                  <div className="sw-fields">
                    <div className="sw-field">
                      <span className="sw-field-key">Chit ID</span>
                      <span className="sw-field-val mono">
                        {winner.chit_id}
                      </span>
                    </div>
                    <div className="sw-field">
                      <span className="sw-field-key">Auction No</span>
                      <span className="sw-field-val">{winner.auction_no}</span>
                    </div>
                    <div className="sw-field">
                      <span className="sw-field-key">Bid Amount</span>
                      <span className="sw-field-val">
                        ₹ {Number(winner.bid_amount).toLocaleString()}
                      </span>
                    </div>
                    <div className="sw-field">
                      <span className="sw-field-key">Prize Amount</span>
                      <span className="sw-field-val">
                        ₹ {Number(winner.prize_amount).toLocaleString()}
                      </span>
                    </div>
                    <div className="sw-field">
                      <span className="sw-field-key">Lot No</span>
                      <span className="sw-field-val mono">{winner.lot_no}</span>
                    </div>
                    <div className="sw-field">
                      <span className="sw-field-key">Winner SS Url</span>
                      <span className="sw-field-val mono">
                        {capturing ? (
                          <span className="sw-screenshot-loading">
                            Capturing...
                          </span>
                        ) : screenshotUrl ? (
                          <button
                            className="sw-ss-link"
                            onClick={() => setPreviewOpen(true)}
                          >
                            View Screenshot ↗
                          </button>
                        ) : (
                          "-"
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="sw-card-footer">
                  <SubmitButton
                    text={"Confirm"}
                    onClick={handleClick}
                    buttonStyle={{
                      background: bg_color,
                      fontFamily: font3,
                      letterSpacing: 2.5,
                      fontSize: 12,
                      padding: 8,
                      textTransform: "uppercase",
                      boxShadow: "0 3px 3px rgba(0,0,0,0.3)",
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {previewOpen && screenshotUrl && (
        <div
          className="sw-preview-overlay"
          onClick={() => setPreviewOpen(false)}
        >
          <div className="sw-preview-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="sw-preview-close"
              onClick={() => setPreviewOpen(false)}
            >
              ✕
            </button>
            <img src={screenshotUrl} alt="Winner Screenshot" />
            <div className="sw-preview-footer">
              <span className="sw-preview-title">
                {winner?.full_name} — {winner?.lot_no}
              </span>
              <a
                href={screenshotUrl}
                download={`Winner_${winner?.lot_no}_${winner?.full_name}.png`}
                className="sw-preview-download"
                onClick={(e) => e.stopPropagation()}
              >
                Download ↓
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
