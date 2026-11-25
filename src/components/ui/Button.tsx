import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { buttonClasses, type ButtonVariant } from "./buttonStyles";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  icon?: ReactNode;
}

/** Native button with the MindEase button styles. Icon renders before the label. */
export function Button({ variant = "primary", icon, className = "", type = "button", children, ...props }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, className)} {...props}>
      {icon}
      {children}
    </button>
  );
}
