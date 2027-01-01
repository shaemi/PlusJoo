export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.CHECKOUT_DB &&
      process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHANNEL_ID) {
    const { notifyNextOrder } = await import("./lib/checkout/telegram");
    async function poll() {
      try {
        await notifyNextOrder();
      } catch {
        console.error("Checkout notification queue unavailable");
      }
      setTimeout(poll, 5000).unref();
    }
    setTimeout(poll, 5000).unref();
  }
}
