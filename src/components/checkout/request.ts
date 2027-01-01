export class CheckoutError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function checkoutRequest(data: Record<string, unknown>) {
  try {
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(18000),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new CheckoutError(result.error || "درخواست انجام نشد.", response.status);
    }
    return result;
  } catch (error) {
    if (error instanceof CheckoutError) throw error;
    throw new Error("ارتباط با سرور برقرار نشد. دوباره تلاش کنید.");
  }
}
