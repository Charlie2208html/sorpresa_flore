//© Zero - Código libre no comercial

// ================================
// CARGA Y ANIMACIÓN DEL SVG
// ================================
fetch("Img/treelove.svg")
  .then((res) => res.text())
  .then((svgText) => {
    const container = document.getElementById("tree-container");
    container.innerHTML = svgText;
    const svg = container.querySelector("svg");
    if (!svg) return;

    const allPaths = Array.from(svg.querySelectorAll("path"));

    allPaths.forEach((path) => {
      path.style.stroke = "#222";
      path.style.strokeWidth = "2.5";
      path.style.fillOpacity = "0";
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.style.transition = "none";
    });

    setTimeout(() => {
      allPaths.forEach((path, i) => {
        path.style.transition = `stroke-dashoffset 1.2s cubic-bezier(.77,0,.18,1) ${i * 0.08}s, fill-opacity 0.5s ${0.9 + i * 0.08}s`;
        path.style.strokeDashoffset = 0;

        setTimeout(
          () => {
            path.style.fillOpacity = "1";
            path.style.stroke = "";
            path.style.strokeWidth = "";
          },
          1200 + i * 80,
        );
      });

      const totalDuration = 1200 + (allPaths.length - 1) * 80 + 500;

      setTimeout(() => {
        svg.classList.add("move-and-scale");

        setTimeout(() => {
          showDedicationText();
          startFloatingObjects();
          showCountdown(); // ✅ countdown nuevo
          setupMusicButton(); // ✅ música YouTube
        }, 1200);
      }, totalDuration);
    }, 50);
  });

// ================================
// EFECTO TYPING
// ================================
function showDedicationText() {
  const text = `Para Flore:

Hoy doy gracias a la vida por la amistad, por las sinceras, por las que cuidan; por las que siempre en las tormentas llegan con una sombrilla...

Gracias por acompañarme en cada paso.`;

  const container = document.getElementById("dedication-text");
  container.classList.add("typing");

  let i = 0;

  function type() {
    if (i <= text.length) {
      container.textContent = text.slice(0, i);
      i++;
      setTimeout(type, text[i - 2] === "\n" ? 350 : 45);
    } else {
      setTimeout(showSignature, 600);
    }
  }

  type();
}

// ================================
// FIRMA
// ================================
function showSignature() {
  const dedication = document.getElementById("dedication-text");

  let signature = dedication.querySelector("#signature");
  if (!signature) {
    signature = document.createElement("div");
    signature.id = "signature";
    signature.className = "signature";
    dedication.appendChild(signature);
  }

  signature.textContent = "Con cariño tu buen amigo Dudis :)";
  signature.classList.add("visible");
}

// ================================
// PÉTALOS FLOTANTES
// ================================
function startFloatingObjects() {
  const container = document.getElementById("floating-objects");

  function spawn() {
    let el = document.createElement("div");
    el.className = "floating-petal";
    el.style.left = `${Math.random() * 90 + 2}%`;
    el.style.top = `${100 + Math.random() * 10}%`;
    container.appendChild(el);

    const duration = 6000 + Math.random() * 4000;
    const drift = (Math.random() - 0.5) * 60;

    setTimeout(() => {
      el.style.transition = `transform ${duration}ms linear, opacity 1.2s`;
      el.style.transform = `translate(${drift}px, -110vh) scale(1)`;
      el.style.opacity = 0.2;
    }, 30);

    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, duration + 2000);

    setTimeout(spawn, 800);
  }

  spawn();
}

// ================================
// COUNTDOWN REENCUENTRO
// ================================
function showCountdown() {
  const container = document.getElementById("countdown");
  const startDate = new Date("2025-10-15T19:29:00");

  function update() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    container.innerHTML = `Tiempo desde el reencuentro:<br>
      <b>${days}d ${hours}h ${minutes}m ${seconds}s</b>`;

    container.classList.add("visible");
  }

  update();
  setInterval(update, 1000);
}

// ================================
// BOTÓN MÚSICA YOUTUBE
// ================================
function setupMusicButton() {
  let btn = document.getElementById("music-btn");

  if (!btn) {
    btn = document.createElement("button");
    btn.id = "music-btn";
    btn.textContent = "▶️ Música";
    btn.style.position = "fixed";
    btn.style.bottom = "18px";
    btn.style.right = "18px";
    btn.style.zIndex = 99;
    btn.style.background = "rgba(255,255,255,0.85)";
    btn.style.border = "none";
    btn.style.borderRadius = "24px";
    btn.style.padding = "10px 18px";
    btn.style.fontSize = "1.1em";
    btn.style.cursor = "pointer";
    document.body.appendChild(btn);
  }

  btn.onclick = () => {
    window.open("https://youtu.be/xQBVQBMuaec?si=m8verBkGOZmiN8ue", "_blank");
  };
}
// ================================
// EXTENSION PRO (NO MODIFICA NADA EXISTENTE)
// ================================

window.addEventListener("DOMContentLoaded", () => {
  // ✨ 1. Brillo animado en la firma
  const observer = new MutationObserver(() => {
    const signature = document.querySelector("#signature");
    if (signature && !signature.classList.contains("glow-added")) {
      signature.classList.add("glow-added");

      signature.style.position = "relative";
      signature.style.animation = "glowPulse 2s infinite alternate";

      const style = document.createElement("style");
      style.innerHTML = `
        @keyframes glowPulse {
          from { text-shadow: 0 0 5px rgba(255,0,100,0.3); }
          to { text-shadow: 0 0 18px rgba(255,0,120,0.9); }
        }
      `;
      document.head.appendChild(style);
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  // 🎆 2. Evento especial cuando se cumplan ciertos días
  const specialDays = [30, 60, 100, 365]; // puedes cambiar números

  const checkInterval = setInterval(() => {
    const countdown = document.getElementById("countdown");
    if (!countdown) return;

    const text = countdown.innerText;
    const match = text.match(/(\d+)d/);
    if (!match) return;

    const days = parseInt(match[1]);

    if (specialDays.includes(days) && !countdown.dataset.celebrated) {
      countdown.dataset.celebrated = "true";

      launchCelebration();
    }
  }, 2000);

  function launchCelebration() {
    for (let i = 0; i < 25; i++) {
      const spark = document.createElement("div");
      spark.style.position = "fixed";
      spark.style.left = Math.random() * 100 + "vw";
      spark.style.top = Math.random() * 100 + "vh";
      spark.style.width = "6px";
      spark.style.height = "6px";
      spark.style.background = "gold";
      spark.style.borderRadius = "50%";
      spark.style.zIndex = 9999;
      spark.style.transition = "all 1.5s ease-out";

      document.body.appendChild(spark);

      setTimeout(() => {
        spark.style.transform = `translateY(-80px) scale(2)`;
        spark.style.opacity = "0";
      }, 50);

      setTimeout(() => spark.remove(), 1600);
    }
  }

  // 🌙 3. Modo noche automático
  const hour = new Date().getHours();

  if (hour >= 19 || hour <= 6) {
    document.body.style.background = "linear-gradient(#0f0f1a, #1a1a2e)";
    document.body.style.color = "#f5f5f5";
  }
});
