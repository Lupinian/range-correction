(() => {
  const sourceTime = document.getElementById("sourceTime");
  const resultTime = document.getElementById("resultTime");
  const factorLabel = document.getElementById("factorLabel");
  const settingsDialog = document.getElementById("settingsDialog");
  const factorInput = document.getElementById("factorInput");
  let digits = "";
  let factor = 1.10;

  const formatTime = (totalSeconds) => {
    const safe = Math.max(0, totalSeconds);
    const minutes = Math.floor(safe / 60);
    const seconds = safe % 60;
    return `${minutes}分${String(seconds).padStart(2, "0")}秒`;
  };

  function update() {
    const raw = digits === "" ? 0 : Number(digits);
    const minutes = Math.floor(raw / 100);
    const seconds = raw % 100;
    const sourceSeconds = minutes * 60 + seconds;
    const convertedSeconds = Math.round(sourceSeconds * factor);

    sourceTime.textContent = formatTime(sourceSeconds);
    resultTime.textContent = formatTime(convertedSeconds);
    factorLabel.textContent = `換算係数 ${factor.toFixed(2)}`;
  }

  document.querySelectorAll("[data-key]").forEach(button => {
    button.addEventListener("click", () => {
      if (digits.length < 6) digits += button.dataset.key;
      update();
    });
  });

  document.querySelector('[data-action="clear"]').addEventListener("click", () => {
    digits = "";
    update();
  });

  document.querySelector('[data-action="backspace"]').addEventListener("click", () => {
    digits = digits.slice(0, -1);
    update();
  });

  document.getElementById("settingsButton").addEventListener("click", () => {
    factorInput.value = factor.toFixed(2);
    settingsDialog.showModal();
  });

  document.getElementById("saveSettings").addEventListener("click", (event) => {
    const next = Number(factorInput.value);
    if (Number.isFinite(next) && next >= 0.1 && next <= 3) {
      factor = next;
      update();
    } else {
      event.preventDefault();
      factorInput.focus();
    }
  });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js").catch(() => {});
    });
  }
  update();
})();
