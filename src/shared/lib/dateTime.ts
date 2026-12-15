// منطقه زمانی رسمی پروژه
const TEHRAN_TIME_ZONE = "Asia/Tehran";

// تبدیل یک تاریخ ISO دریافتی از API به تاریخ و ساعت تهران
// مثال: 2026-12-15T18:31:00Z
// خروجی: 2026-12-15T22:01:00
export const fromTehranIso = (value?: string | null): string => {
  if (!value) return "";

  // تاریخ بدون ساعت را تغییر نمی‌دهیم
  if (!value.includes("T")) return value;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TEHRAN_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "00";

  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}:${get("second")}`;
};

// محاسبه اختلاف منطقه زمانی تهران با UTC در یک لحظه مشخص
const getTehranOffset = (timestamp: number): number => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TEHRAN_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(timestamp));

  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);

  const representedAsUtc = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour"),
    get("minute"),
    get("second"),
  );

  return representedAsUtc - Math.floor(timestamp / 1000) * 1000;
};

// تبدیل تاریخ و ساعت تهران داخل فرم به ISO استاندارد برای API
// مثال: 2026-12-15T22:01:00
// خروجی: 2026-12-15T18:31:00.000Z
export const toTehranIso = (value?: string | null): string | undefined => {
  if (!value) return undefined;

  // اگر مقدار از قبل منطقه زمانی دارد، دوباره تبدیلش نمی‌کنیم
  if (/(Z|[+-]\d{2}:\d{2})$/i.test(value)) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
  }

  const match = value.match(
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/,
  );

  if (!match) return undefined;

  const [, year, month, day, hour, minute, second = "00"] = match;

  const localAsUtc = Date.UTC(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute),
    Number(second),
  );

  // ابتدا اختلاف منطقه زمانی را محاسبه می‌کنیم
  let utcTimestamp = localAsUtc - getTehranOffset(localAsUtc);

  // سپس با لحظه محاسبه‌شده دوباره اختلاف را بررسی می‌کنیم
  utcTimestamp = localAsUtc - getTehranOffset(utcTimestamp);

  return new Date(utcTimestamp).toISOString();
};

// نمایش تاریخ و ساعت در منطقه زمانی تهران
export const formatTehranDateTime = (value?: string | null): string => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("fa-IR", {
    timeZone: TEHRAN_TIME_ZONE,
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
// نمایش تاریخ در منطقه زمانی تهران
export const formatTehranDate = (value?: string | null): string => {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("fa-IR", {
    timeZone: TEHRAN_TIME_ZONE,
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// نمایش ساعت در منطقه زمانی تهران
export const formatTehranTime = (value?: string | null): string => {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleTimeString("fa-IR", {
    timeZone: TEHRAN_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
};
