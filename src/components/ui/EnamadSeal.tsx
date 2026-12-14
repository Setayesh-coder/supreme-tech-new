// src/components/ui/EnamadSeal.tsx
// کد دقیقاً مطابق کد رسمی اینماد است؛ هیچ ویژگی اضافه یا تغییری نباید داده شود.
const enamadAttrs = { code: "SY5NUGlVYQ2FV0HwWWULDAANp9Il1WWK" } as Record<string, string>;

export const EnamadSeal = () => (
  <a
    referrerPolicy="origin"
    target="_blank"
    href="https://trustseal.enamad.ir/?id=7058653&Code=SY5NUGlVYQ2FV0HwWWULDAANp9Il1WWK"
  >
    <img
      referrerPolicy="origin"
      src="https://trustseal.enamad.ir/logo.aspx?id=7058653&Code=SY5NUGlVYQ2FV0HwWWULDAANp9Il1WWK"
      alt=""
      style={{ cursor: "pointer" }}
      {...enamadAttrs}
    />
  </a>
);
