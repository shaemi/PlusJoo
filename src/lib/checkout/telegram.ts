import { database } from "./database";

async function telegram(method: string, data: Record<string, unknown>) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHANNEL_ID, ...data }),
  });
  const body = await response.json();
  if (!response.ok || !body.ok) throw new Error("Telegram request failed");
  return body.result;
}
export async function notifySessionReady(orderId: string, email: string) {
  await telegram("sendMessage", {
    text: `سفارش ${orderId} ورود موفق بود\nایمیل: ${email}\nsession در بک‌اند ذخیره شد`,
  });
}
export async function notifyNextOrder() {
  const db = database();
  // A lease allows recovery after a restart without concurrent senders.
  const order = db.prepare(`
    UPDATE orders SET notify_at = ?
    WHERE id = (SELECT id FROM orders WHERE notify_at <= ? ORDER BY notify_at LIMIT 1)
    RETURNING id, email, phone, failures
  `).get(Date.now() + 60000, Date.now());
  if (!order) return;

  try {
    const channel = await telegram("getChat", {});
    if (channel.type !== "channel" || channel.username || channel.active_usernames?.length) {
      throw new Error("Expected a private channel");
    }
    await telegram("sendMessage", {
      text: [
        `سفارش ${order.id} · در انتظار پرداخت`,
        `ایمیل: ${order.email || "وارد نشده"}`,
        `موبایل تأییدشده: ${order.phone}`,
      ].join("\n"),
      protect_content: true,
      link_preview_options: { is_disabled: true },
    });
  } catch {
    console.error("Checkout notification failed, retry scheduled");
    const delay = Math.min(3600, 30 * 2 ** Number(order.failures));
    db.prepare("UPDATE orders SET failures = failures + 1, notify_at = ? WHERE id = ?")
      .run(Date.now() + delay * 1000, order.id);
    return;
  }
  db.prepare("UPDATE orders SET notify_at = NULL WHERE id = ?").run(order.id);
}
