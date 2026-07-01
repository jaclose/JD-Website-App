import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import {
  buttonBaseClass,
  buttonSizeClasses,
  buttonVariantClasses,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/common/button-styles";

// Shared button element that applies the standard variant and size styles.
/** Props for the shared Button, extending native button attributes. */
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

/** Renders a styled button element. */
export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        buttonBaseClass,
        buttonVariantClasses[variant],
        buttonSizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
