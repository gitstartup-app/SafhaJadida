import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowForward } from "./Icons";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "onDarkPrimary"
  | "onDarkSecondary";

type ButtonSize = "sm" | "md" | "lg";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

type ActionLinkProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
    href: string;
  };

export type ButtonProps = ActionButtonProps | ActionLinkProps;

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-[0.875rem]",
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-[52px] px-7 text-[0.96875rem]",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    "bg-[var(--color-teal)] text-[var(--color-paper)] border border-[var(--color-teal)]",
    "hover:bg-[var(--color-teal-dark)] hover:border-[var(--color-teal-dark)]",
    "after:bg-[var(--color-gold)]",
  ].join(" "),
  secondary: [
    "bg-transparent text-[var(--color-ink)] border border-[var(--color-rule-strong)]",
    "hover:bg-[var(--color-teal-tint)] hover:border-[var(--color-teal)] hover:text-[var(--color-teal-dark)]",
    "after:bg-[var(--color-teal)]",
  ].join(" "),
  onDarkPrimary: [
    "bg-[var(--color-paper)] text-[var(--color-ink)] border border-[var(--color-paper)]",
    "hover:bg-[var(--color-paper-elevated)]",
    "after:bg-[var(--color-gold)]",
  ].join(" "),
  onDarkSecondary: [
    "bg-transparent text-[var(--color-paper)] border border-[var(--color-rule-dark-strong)]",
    "hover:bg-[rgba(248,243,230,0.08)] hover:border-[var(--color-mint)]",
    "after:bg-[var(--color-mint)]",
  ].join(" "),
};

const baseClasses = [
  "group relative inline-flex items-center justify-center gap-2.5",
  "rounded-[var(--radius-arch)] font-medium",
  "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-tactile)]",
  "overflow-hidden cursor-pointer select-none whitespace-nowrap",
  "disabled:opacity-55 disabled:cursor-not-allowed",
  "after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px]",
  "after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-[var(--duration-base)] after:ease-[var(--ease-tactile)]",
  "ltr:after:origin-left rtl:after:origin-right",
].join(" ");

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    withArrow = false,
    children,
    className = "",
  } = props;

  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <span className="inline-flex transition-transform duration-[var(--duration-fast)] ease-[var(--ease-tactile)] ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
          <ArrowForward size={15} />
        </span>
      ) : null}
    </>
  );

  if (typeof props.href === "string") {
    const {
      href,
      variant: _v,
      size: _s,
      withArrow: _a,
      children: _c,
      className: _cl,
      ...anchorRest
    } = props;
    return (
      <a href={href} className={classes} {...anchorRest}>
        {content}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    withArrow: _a,
    children: _c,
    className: _cl,
    type = "button",
    ...buttonRest
  } = props;

  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
