import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "filled" | "outline" | "blacked" | "gray";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon?: ReactNode;
  variant?: ButtonVariant;
}

const Button = ({
  label,
  icon,
  variant = "filled",
  className = "",
  ...props
}: ButtonProps) => {
  const base =
    `
    inline-flex items-center justify-center gap-2
    w-full sm:w-auto
    rounded-lg font-medium
    text-sm sm:text-base
    px-2 py-1 sm:px-6 sm:py-3
    transition
  `;

  const variants: Record<ButtonVariant, string> = {
    filled:
      "bg-[#F2F2F2] text-black shadow-[0_2px_0_rgba(0,0,0,0.12)] hover:bg-[#EAEAEA]",
    outline:
      "border border-gray-300 text-black hover:bg-gray-100",
    blacked:
      "bg-black text-white shadow-[0_2px_0_rgba(0,0,0,0.12)] hover:bg-[#F2F2F2] hover:text-black",
    gray:
      "bg-[#686868] text-white shadow-[0_2px_0_rgba(0,0,0,0.12)] hover:bg-gray-500",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      <span>{label}</span>
    </button>
  );
};

export default Button;
