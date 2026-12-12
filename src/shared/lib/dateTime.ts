// src/shared/lib/dateTime.ts

// ورودی: '2026-12-13T22:01' یا '2026-12-13T22:01:00'
// خروجی: '2026-12-13T22:01:00+03:30'
export const toTehranIso = (value?: string | null) => {
  if (!value) return undefined;
  if (/(Z|[+-]\d{2}:\d{2})$/.test(value)) return value;
  const withSeconds = value.length === 16 ? `${value}:00` : value;
  return `${withSeconds}+03:30`;
};

// نمایش ساعت درست برای کاربر
export const formatTehranDateTime = (value?: string | null) => {
  if (!value) return "—";
  return new Date(value).toLocaleString("fa-IR", { timeZone: "Asia/Tehran" });
};
