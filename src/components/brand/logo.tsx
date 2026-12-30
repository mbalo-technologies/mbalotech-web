import { cn } from "@/lib/utils/cn";
import { MONOGRAM_ACCENT, MONOGRAM_BODY, WORDMARK } from "./paths";

type LogoProps = {
  className?: string;
  /** Accessible name. Leave it out when nearby text already names the logo. */
  title?: string;
};

const labelling = (title?: string) =>
  title
    ? ({ role: "img", "aria-label": title } as const)
    : ({ "aria-hidden": true } as const);

/** The full horizontal logo. Its navy parts follow the text colour, so it suits both themes. */
export function Logo({ className, title }: LogoProps) {
  return (
    <svg
      viewBox="18 18 816 189"
      className={cn("h-8 w-auto", className)}
      {...labelling(title)}
    >
      <path fill="currentColor" d={MONOGRAM_BODY} />
      <path fill="#007F77" d={MONOGRAM_ACCENT} />
      <path fill="currentColor" fillRule="evenodd" d={WORDMARK} />
    </svg>
  );
}

export function Monogram({ className, title }: LogoProps) {
  return (
    <svg
      viewBox="18 18 243 189"
      className={cn("h-8 w-auto", className)}
      {...labelling(title)}
    >
      <path fill="currentColor" d={MONOGRAM_BODY} />
      <path fill="#007F77" d={MONOGRAM_ACCENT} />
    </svg>
  );
}
