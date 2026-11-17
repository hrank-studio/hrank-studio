import Image from "next/image";

const variants = {
  horizontal: { src: "/images/brand/logo-horizontal.webp", width: 1086, height: 362 },
  vertical: { src: "/images/brand/logo-vertical.webp", width: 600, height: 600 },
  icon: { src: "/images/brand/icon.webp", width: 512, height: 512 },
};

export default function BrandLogo({
  variant = "horizontal",
  preload = false,
}: {
  variant?: keyof typeof variants;
  preload?: boolean;
}) {
  return (
    <Image
      {...variants[variant]}
      alt="HRank Studio"
      className={`brand-logo brand-logo--${variant}`}
      preload={preload}
      sizes={variant === "horizontal" ? "(max-width: 700px) 140px, 180px" : variant === "vertical" ? "112px" : "44px"}
    />
  );
}
