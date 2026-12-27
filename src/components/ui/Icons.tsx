import type { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function ArrowForward({ size = 16, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`rtl:rotate-180 ${className}`}
      {...props}
    >
      <path
        d="M2.5 8H13.5M13.5 8L9 3.5M13.5 8L9 12.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ArrowDown({ size = 15, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M8 2.5V13.5M8 13.5L3.5 9M8 13.5L12.5 9"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ArrowUp({ size = 15, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M8 13.5V2.5M8 2.5L3.5 7M8 2.5L12.5 7"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CheckTick({ size = 15, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M3 8.5L6.4 11.8L13.2 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function AlertMarker({ size = 16, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M8 1.75L14.25 13.25H1.75L8 1.75Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path d="M8 6V9.25" stroke="currentColor" strokeWidth="1.35" />
      <rect x="7.35" y="10.75" width="1.3" height="1.3" fill="currentColor" />
    </svg>
  );
}

export function CreaseGrip({ size = 18, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M6.2 5.5L3 9L6.2 12.5M11.8 5.5L15 9L11.8 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
      <path d="M9 4V14" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
    </svg>
  );
}

export function MenuLines({ size = 20, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M3 6H17M3 10.5H17M3 15H12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CloseCross({ size = 20, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function InstagramMark({ size = 14, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="3" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="8" cy="8" r="2.4" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="11.35" cy="4.65" r="0.7" fill="currentColor" />
    </svg>
  );
}

export function LinkedInMark({ size = 14, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="2.25" y="2.25" width="11.5" height="11.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5.1 7.1V11.6M5.1 4.7V4.75M7.6 11.6V8.7C7.6 7.7 8.2 7.1 9.1 7.1C10 7.1 10.6 7.7 10.6 8.7V11.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="square" />
    </svg>
  );
}

export function TikTokMark({ size = 14, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M9.1 2.6V9.15C9.1 10.45 8.05 11.5 6.75 11.5C5.45 11.5 4.4 10.45 4.4 9.15C4.4 7.85 5.45 6.8 6.75 6.8C6.95 6.8 7.14 6.83 7.32 6.88V5.05C7.14 5.02 6.95 5 6.75 5C4.45 5 2.6 6.85 2.6 9.15C2.6 11.45 4.45 13.3 6.75 13.3C9.05 13.3 10.9 11.45 10.9 9.15V6.35C11.55 6.75 12.3 7 13.15 7V5.2C12.05 5.15 11.1 4.55 10.55 3.7C10.2 3.15 10 2.85 9.1 2.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WebsiteDoorIcon({ size = 28, className = "", ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M5 23V8.5L14 4l9 4.5V23" stroke="currentColor" strokeWidth="1.4" />
      <path d="M11 23v-7h6v7" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function AgentDoorIcon({ size = 28, className = "", ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="5" y="6" width="18" height="13" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 23h8M14 19v4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9 11h10M9 14.5h6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function AssistanceDoorIcon({ size = 28, className = "", ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M6 7h11v14H6z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M17 10h5v14H11" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9 11h5M9 14.5h5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ChevronDown({ size = 16, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M3.5 6L8 10.5L12.5 6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}
