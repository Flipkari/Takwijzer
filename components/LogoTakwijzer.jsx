import Image from "next/image";

const LOGO = {
  src: "/brand/takwijzer-logo.png",
  width: 1473,
  height: 431,
};

const SYMBOL = {
  src: "/brand/takwijzer-symbol.png",
  width: 543,
  height: 407,
};

/** Transparant Takwijzer-woordmerk, met optionele compacte T-variant. */
export default function LogoTakwijzer({
  symbolOnly = false,
  className = "",
  imageClassName = "",
}) {
  const asset = symbolOnly ? SYMBOL : LOGO;

  return (
    <span className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src={asset.src}
        alt="Takwijzer"
        width={asset.width}
        height={asset.height}
        quality={95}
        priority
        sizes={
          symbolOnly
            ? "54px"
            : "(min-width: 1024px) 180px, (min-width: 768px) 140px, 125px"
        }
        className={`block w-auto max-w-[190px] object-contain ${
          symbolOnly
            ? "h-[36px] md:h-[40px] lg:h-[48px]"
            : "h-[32px] md:h-[40px] lg:h-[50px] lg:max-w-[240px]"
        } ${imageClassName}`}
      />
    </span>
  );
}
