import { NextResponse } from "next/server";

const TELEGRAM_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

async function sendTelegramMessage(chatId: number, text: string) {
  if (!TELEGRAM_TOKEN) return;
  await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "Markdown",
    }),
  });
}

export async function POST(req: Request) {
  try {
    const update = await req.json();
    const message = update?.message;
    const chatId = message?.chat?.id;
    const text = message?.text?.trim();

    if (!chatId || !text) {
      return NextResponse.json({ ok: true });
    }

    if (text === "/start") {
      await sendTelegramMessage(
        chatId,
        "Halo! Saya *Nuralyf AI Workforce Bot*.\n\nKirim perintah apa saja (contoh: _Cek risiko kontrak vendor SaaS & hitung ROI-nya_), dan saya akan mengarahkannya ke departemen yang tepat!"
      );
      return NextResponse.json({ ok: true });
    }

    // Panggil endpoint /api/orchestrate milik proyek sendiri
    const origin = new URL(req.url).origin;
    const res = await fetch(`${origin}/api/orchestrate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: text }),
    });

    const data = await res.json();
    if (!res.ok) {
      await sendTelegramMessage(
        chatId,
        `Maaf, terjadi kendala: ${data.error || "Gagal memproses perintah."}`
      );
      return NextResponse.json({ ok: true });
    }

    // Format balasan ringkas untuk Telegram
    const routesText = (data.routes || [])
      .map(
        (r: { department: string; skillName: string; output: string }) =>
          `*${r.department} · ${r.skillName}*\n${r.output}`
      )
      .join("\n\n---\n\n");

    const reply = `*${data.intent}*\n\n*Ringkasan Eksekutif:*\n${data.executiveSummary}\n\n${routesText}`;

    // Telegram membatasi 4096 karakter per pesan
    await sendTelegramMessage(chatId, reply.slice(0, 4000));

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Telegram webhook error:", err);
    return NextResponse.json({ ok: true });
  }
}