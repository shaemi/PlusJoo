export function digits(value: string) {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => String(digit.charCodeAt(0) & 15));
}

export function mobileNumber(value: string) {
  const phone = digits(value).replace(/[\s-]/g, "").replace(/^(?:\+98|0098)/, "0");
  return /^09\d{9}$/.test(phone) ? phone : "";
}

export function validEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    && !/[\p{Cc}\p{Cf}]/u.test(value);
}
