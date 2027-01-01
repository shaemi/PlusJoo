import { createHmac, randomInt, randomUUID } from "node:crypto";
import { transaction } from "@/lib/checkout/database";
import { digits, mobileNumber, validEmail } from "@/lib/checkout/validation";
import { ACTIVE_PLAN, findCoupon } from "@/lib/data";

const minute = 60_000;

function error(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

function digest(...values: string[]) {
  return createHmac("sha256", process.env.OTP_SECRET!)
    .update(JSON.stringify(values)).digest("hex");
}

async function sendCode(phone: string, ip: string) {
  const key = process.env.IRANPAYAMAK_API_KEY;
  const pattern = process.env.IRANPAYAMAK_PATTERN;
  const sender = process.env.IRANPAYAMAK_LINE;
  if (!key || !pattern || !sender) return error("سرویس پیامک هنوز فعال نشده است.", 503);

  const id = randomUUID();
  const now = Date.now();
  const ipHash = digest("ip", ip);
  const limited = transaction((db) => {
    db.prepare("DELETE FROM challenges WHERE created <= ?").run(now - 60 * minute);
    const counts = db.prepare(`
      SELECT count(*) AS total, count(*) FILTER (WHERE phone = ?) AS mobile,
        count(*) FILTER (WHERE ip_hash = ?) AS address,
        count(*) FILTER (WHERE phone = ? AND created > ?) AS recent
      FROM challenges
    `).get(phone, ipHash, phone, now - minute)!;
    if (counts.recent || Number(counts.mobile) >= 5 ||
        Number(counts.address) >= 20 || Number(counts.total) >= 200) return true;
    db.prepare("INSERT INTO challenges (id, phone, ip_hash, created) VALUES (?, ?, ?, ?)")
      .run(id, phone, ipHash, now);
    return false;
  });
  if (limited) return error("تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.", 429);

  const code = String(randomInt(100000, 1000000));
  try {
    const response = await fetch("https://api.iranpayamak.com/ws/v1/sms/pattern", {
      method: "POST",
      headers: {
        "Api-Key": key,
        "Idempotency-Key": id,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        code: pattern,
        attributes: { code },
        recipient: phone,
        line_number: sender,
        number_format: "english",
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok || (await response.json()).status !== "success") {
      console.error("SMS provider rejected request", response.status);
      throw new Error("SMS rejected");
    }
  } catch {
    return error("ارسال پیامک انجام نشد. یک دقیقه دیگر دوباره تلاش کنید.", 502);
  }

  transaction((db) => {
    db.prepare("UPDATE challenges SET digest = NULL WHERE phone = ?").run(phone);
    db.prepare("UPDATE challenges SET digest = ? WHERE id = ?")
      .run(digest(id, phone, code), id);
  });
  return Response.json({ challenge: id, resendAfter: 60, expiresIn: 180 });
}

function verifyCode(body: Record<string, unknown>, phone: string) {
  const { challenge } = body;
  const code = typeof body.code === "string" ? digits(body.code) : "";
  if (typeof challenge !== "string" || !/^\d{6}$/.test(code)) {
    return error("کد شش‌رقمی پیامک را وارد کنید.");
  }
  return transaction((db) => {
    const row = db.prepare("SELECT * FROM challenges WHERE id = ? AND phone = ?")
      .get(challenge, phone);
    if (!row?.digest || Number(row.attempts) >= 5 || Date.now() - Number(row.created) >= 3 * minute) {
      return error("کد دیگر معتبر نیست. کد جدید بگیرید.", 410);
    }
    const proof = digest("verified", challenge, phone, code);
    const verifiedDigest = digest("proof", proof);
    // A lost verification response can be retried with the same code.
    if (row.digest === verifiedDigest) return Response.json({ proof });
    if (row.digest !== digest(challenge, phone, code)) {
      db.prepare("UPDATE challenges SET attempts = attempts + 1 WHERE id = ?").run(challenge);
      if (Number(row.attempts) === 4) return error("تعداد تلاش‌ها تمام شد. کد جدید بگیرید.", 410);
      return error("کد اشتباه است. دوباره وارد کنید.");
    }
    db.prepare("UPDATE challenges SET digest = ? WHERE id = ?").run(verifiedDigest, challenge);
    return Response.json({ proof });
  });
}

function submitOrder(body: Record<string, unknown>, phone: string) {
  const { challenge, proof, activationMode, gateway, acceptedTerms, notes, couponCode } = body;
  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (typeof challenge !== "string" || typeof proof !== "string" || !proof) {
    return error("ابتدا شماره موبایل را تأیید کنید.", 410);
  }
  if ((activationMode !== "existing" && activationMode !== "new") ||
      (gateway !== "zarinpal" && gateway !== "shaparak") || acceptedTerms !== true ||
      typeof notes !== "string" || notes.length > 500 || typeof couponCode !== "string" ||
      ((activationMode === "existing" || email) && !validEmail(email))) {
    return error("اطلاعات سفارش را بررسی کنید.");
  }
  const coupon = findCoupon(couponCode);
  if (couponCode && !coupon) return error("کد تخفیف معتبر نیست.");
  const price = ACTIVE_PLAN.priceToman;
  const amount = price - Math.round(price * (coupon?.discountPercent ?? 0) / 100);
  const receipt = digest("order", challenge, phone, proof, email, activationMode, gateway, notes, couponCode);
  return transaction((db) => {
    const row = db.prepare("SELECT * FROM challenges WHERE id = ? AND phone = ?")
      .get(challenge, phone);
    if (row?.receipt === receipt) {
      // A retry after a lost response returns the original order.
      const order = db.prepare("SELECT id FROM orders WHERE challenge = ?").get(challenge)!;
      return Response.json({ orderId: order.id });
    }
    if (row?.digest !== digest("proof", proof) || Date.now() - Number(row.created) >= 15 * minute) {
      return error("شماره موبایل را دوباره تأیید کنید.", 410);
    }
    if (!ACTIVE_PLAN.inStock) return error("موجودی این اشتراک تمام شده است.", 409);
    const orderId = "PJ-" + randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase();
    db.prepare(`
      INSERT INTO orders (id, challenge, created, phone, email, mode, notes, plan,
        amount, coupon, gateway, notify_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(orderId, challenge, Date.now(), phone, email, activationMode, notes,
      ACTIVE_PLAN.id, amount, couponCode, gateway, Date.now());
    db.prepare("UPDATE challenges SET digest = NULL, receipt = ? WHERE id = ?")
      .run(receipt, challenge);
    return Response.json({ orderId });
  });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin &&
      !["https://plusjoo.com", "https://www.plusjoo.com"].includes(origin) &&
      process.env.NODE_ENV === "production") return error("درخواست نامعتبر است.", 403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return error("درخواست نامعتبر است.", 415);
  }
  const raw = await request.text();
  if (raw.length > 4096) return error("حجم اطلاعات زیاد است.", 413);
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return error("درخواست نامعتبر است.");
  }
  const phone = typeof body?.phone === "string" ? mobileNumber(body.phone) : "";
  if (!phone) return error("شماره موبایل معتبر وارد کنید.");
  if (!process.env.CHECKOUT_DB || !process.env.OTP_SECRET ||
      !process.env.TELEGRAM_BOT_TOKEN || !/^-100\d+$/.test(process.env.TELEGRAM_CHANNEL_ID ?? "")) {
    return error("ثبت سفارش هنوز فعال نشده است.", 503);
  }
  try {
    if (body.action === "send") return await sendCode(phone, request.headers.get("x-real-ip") ?? "local");
    if (body.action === "verify") return verifyCode(body, phone);
    if (body.action === "order") return submitOrder(body, phone);
    if (body.action === "login") {
      const { email, password, totpSecret } = body;
      // فراخوانی toSub2 برای ورود
      const loginResult = await fetch("http://127.0.0.1:4399/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, totpSecret }),
      });
      const loginData = await loginResult.json();
      
      // فرض کنید toSub2 یک job_id برمی‌گرداند، باید وضعیت را polling کنید تا تکمیل شود
      // پس از تکمیل، session_token را از toSub2 دریافت کنید (این بخش نیاز به تغییر کد toSub2 دارد، به زیر مراجعه کنید)
      
      // session_token را در پایگاه داده ذخیره کنید
      transaction((db) => {
        db.prepare(
          "INSERT INTO chatgpt_sessions (id, order_id, email, session_token, created) VALUES (?, ?, ?, ?, ?)"
        ).run(randomUUID(), body.orderId || "", email, loginData.sessionToken, Date.now());
      });
      
      return Response.json({ ok: true });
    }
    return error("درخواست نامعتبر است.");
  } catch {
    console.error("Checkout processing failed");
    return error("ثبت درخواست انجام نشد. دوباره تلاش کنید.", 503);
  }
}
