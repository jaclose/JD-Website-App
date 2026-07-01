import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  buttonBaseClass,
  buttonSizeClasses,
  buttonVariantClasses,
  type ButtonSize,
} from "@/components/common/button-styles";

type LinkButtonProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    variant?: Exclude<keyof typeof buttonVariantClasses, "ghost">;
    size?: ButtonSize;
    trailingIcon?: boolean;
  };

// Next.js link styled as a button, with an optional trailing arrow icon.
/** Renders a styled navigation link that looks like a button. */
export function LinkButton({
  children,
  className,
  variant = "primary",
  size = "md",
  trailingIcon = false,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(
        buttonBaseClass,
        buttonVariantClasses[variant],
        buttonSizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
      {trailingIcon ? <ArrowRight className="h-4 w-4" /> : null}
    </Link>
  );
}
