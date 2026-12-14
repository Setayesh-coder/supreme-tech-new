import { useEffect, useRef } from "react";

const EnamadSeal = () => {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    imageRef.current?.setAttribute("code", "SY5NUGlVYQ2FV0HwWWULDAANp9Il1WWK");
  }, []);

  return (
    <a
      referrerPolicy="origin"
      target="_blank"
      href="https://trustseal.enamad.ir/?id=7058653&Code=SY5NUGlVYQ2FV0HwWWULDAANp9Il1WWK"
    >
      <img
        ref={imageRef}
        referrerPolicy="origin"
        src="https://trustseal.enamad.ir/logo.aspx?id=7058653&Code=SY5NUGlVYQ2FV0HwWWULDAANp9Il1WWK"
        alt=""
        style={{ cursor: "pointer" }}
      />
    </a>
  );
};

export default EnamadSeal;
