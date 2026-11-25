import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { buttonClasses, type ButtonVariant } from "./buttonStyles";

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: ButtonVariant;
  icon?: ReactNode;
  className?: string;
}

/** A link styled as a button. Use for navigation actions (CTAs). */
export function ButtonLink({ variant = "primary", icon, className = "", children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {children}
      {icon}
    </Link>
  );
}
