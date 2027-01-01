import type { Coupon } from "./types";

export const COUPONS: Coupon[] = [
  {
    code: "PLUS10",
    discountPercent: 10,
    description: "تخفیف ۱۰ درصدی سفارش اول پلاس جو",
  },
];

export function findCoupon(code: string): Coupon | undefined {
  const normalized = code.trim().toUpperCase();
  return COUPONS.find((coupon) => coupon.code === normalized);
}
