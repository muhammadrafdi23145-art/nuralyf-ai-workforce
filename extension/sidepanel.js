// Nanti saat sudah deploy ke Vercel, ganti URL ini dengan domain Vercel-mu
const API_BASE_URL = "https://nuralyf-ai-workforce.vercel.app";

const promptEl = document.getElementById("prompt");
const runBtn = document.getElementById("runBtn");
const outputEl = document.getElementById("output");

runBtn.addEventListener("click", async () => {
  const prompt = promptEl.value.trim();
  if (!prompt) return;

  runBtn.disabled = true;
  runBtn.textContent = "Memproses...";
  outputEl.innerHTML = "";

  try {
    const res = await fetch(`${API_BASE_URL}/api/orchestrate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Gagal memproses perintah.");
    }

    const summaryCard = document.createElement("div");
    summaryCard.className = "card";
    summaryCard.innerHTML = `
      <div class="card-title">Ringkasan Eksekutif · ${data.intent}</div>
      <p>${data.executiveSummary}</p>
    `;
    outputEl.appendChild(summaryCard);

    (data.routes || []).forEach((route) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="card-title">${route.department} · ${route.skillName}</div>
        <p>${route.output}</p>
      `;
      outputEl.appendChild(card);
    });
  } catch (err) {
    const errDiv = document.createElement("div");
    errDiv.className = "error";
    errDiv.textContent = err.message || "Gagal menghubungi server.";
    outputEl.appendChild(errDiv);
  } finally {
    runBtn.disabled = false;
    runBtn.textContent = "Jalankan Perintah";
  }
});