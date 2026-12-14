// src/components/ui/EnamadSeal.tsx

// اینماد به ویژگی غیراستاندارد code نیاز دارد؛ با spread اضافه می‌شود
const enamadAttrs = { code: "SY5NUGlVYQ2FV0HwWWULDAANp9Il1WWK" } as Record<string, string>;

export const EnamadSeal = () => (
  <a
    referrerPolicy="origin"
    target="_blank"
    rel="noopener noreferrer"
    href="https://trustseal.enamad.ir/?id=7058653&Code=SY5NUGlVYQ2FV0HwWWULDAANp9Il1WWK"
    className="inline-block"
  >
    <img
      referrerPolicy="origin"
      src="https://trustseal.enamad.ir/logo.aspx?id=7058653&Code=SY5NUGlVYQ2FV0HwWWULDAANp9Il1WWK"
      alt="نماد اعتماد الکترونیکی"
      style={{ cursor: "pointer" }}
      {...enamadAttrs}
      className="h-[60px] w-auto"
    />
  </a>
);
