import Image from "next/image";

/** Logo Seranya empilé (icône au-dessus du nom), pour les pages d'authentification. */
export default function Wordmark({ size = "md", className = "" }: { size?: "md" | "lg"; className?: string }) {
  const h = size === "lg" ? 120 : 96;
  return (
    <span className={`flex flex-col items-center ${className}`}>
      <Image
        src="/logos/brand/seranya-logo-stacked.svg"
        alt="Seranya"
        width={Math.round((h * 890.2) / 857.3)}
        height={h}
        unoptimized
        style={{ height: h, width: "auto" }}
      />
    </span>
  );
}
