import Link from "next/link";

interface LogoProps {
  href?: string;
  className?: string;
  size?: number;
}

export function Logo({ href = "/", className = "", size = 120 }: LogoProps) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo_BB.png"
      alt="Logo"
      width={size}
      height={size}
      className={`object-contain ${className}`}
    />
  );
  if (href) {
    return (
      <Link href={href} className={`inline-block ${className}`}>
        {img}
      </Link>
    );
  }
  return img;
}
