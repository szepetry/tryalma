import { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant?: "primary" | "secondary";
    href?: string;
  };

export default function Button({
  children,
  variant = "primary",
  className = "",
  href,
  ...props
}: ButtonProps) {
  const base =
    "items-center justify-center rounded-md font-medium transition-colors cursor-pointer focus:outline-none disabled:opacity-50 disabled:pointer-events-none";

  const variants: Record<typeof variant, string> = {
    primary: "bg-black text-white hover:bg-gray-800 px-4 py-2 text-sm",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300 px-4 py-2 text-sm",
  };

  if (href) {
    return (
      <a
        href={href}
        className={`${base} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
