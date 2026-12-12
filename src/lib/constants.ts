// src/lib/constants.ts
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://supremetech.ir/api/v1";

// آدرس ریشه‌ی سرور برای فایل‌ها (بدون /api/v1)
export const FILES_BASE_URL = API_BASE_URL.replace(/\/api\/v1\/?$/, "");

export const getImageUrl = (url: string | null | undefined): string => {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${FILES_BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
};