import type {
  ButtonIntent,
  ButtonSize,
  ButtonStyleProps,
  ButtonVariant,
} from "./Button.types";

const baseStyle =
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap select-none rounded-full border font-sans text-button font-semibold tracking-[0.16em] transition-all duration-300 ease-standard hover:scale-102 hover:tracking-[0.22em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [[lang=ar]_&]:tracking-normal [[lang=ar]_&]:hover:tracking-normal ";

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 gap-1.5 px-5 text-body-sm",
  md: "h-11 px-7",
  lg: "h-12 px-8",
  xl: "h-14 gap-2.5 px-9 text-body-lg",
};

const iconSizes: Record<ButtonSize, string> = {
  sm: "size-9 gap-0 p-0",
  md: "size-11 gap-0 p-0",
  lg: "size-12 gap-0 p-0",
  xl: "size-14 gap-0 p-0",
};

const solid: Record<ButtonIntent, string> = {
  primary:
    "border-transparent bg-primary text-white hover:bg-primary-hover active:bg-primary-active",
  secondary:
    "border-transparent bg-secondary text-white hover:bg-secondary-hover active:bg-secondary-active",
  accent:
    "border-transparent bg-accent text-espresso hover:bg-accent-hover active:bg-accent-active",
  success:
    "border-transparent bg-success text-white hover:bg-[color-mix(in_oklab,var(--color-success),black_12%)] active:bg-[color-mix(in_oklab,var(--color-success),black_22%)]",
  warning:
    "border-transparent bg-warning-solid text-espresso hover:bg-[color-mix(in_oklab,var(--color-warning-solid),white_12%)] active:bg-[color-mix(in_oklab,var(--color-warning-solid),white_22%)]",
  danger:
    "border-transparent bg-error text-white hover:bg-[color-mix(in_oklab,var(--color-error),black_12%)] active:bg-[color-mix(in_oklab,var(--color-error),black_22%)]",
  info: "border-transparent bg-info-solid text-white hover:bg-[color-mix(in_oklab,var(--color-info-solid),black_12%)] active:bg-[color-mix(in_oklab,var(--color-info-solid),black_22%)]",
  neutral:
    "border-transparent bg-foreground text-background hover:bg-muted active:bg-foreground",
  cream:
    "border-transparent bg-background-secondary text-espresso hover:bg-[color-mix(in_oklab,var(--color-background-secondary),var(--color-espresso)_10%)] active:bg-[color-mix(in_oklab,var(--color-background-secondary),var(--color-espresso)_18%)]",
};

const outline: Record<ButtonIntent, string> = {
  primary:
    "border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-white",
  secondary:
    "border-2 border-secondary bg-transparent text-secondary hover:bg-secondary hover:text-white",
  accent:
    "border-2 border-accent bg-transparent text-accent hover:bg-accent hover:text-espresso",
  success:
    "border-2 border-success bg-transparent text-success hover:bg-success hover:text-white",
  warning:
    "border-2 border-warning bg-transparent text-warning hover:bg-warning-solid hover:text-espresso",
  danger:
    "border-2 border-error bg-transparent text-error hover:bg-error hover:text-white",
  info: "border-2 border-info bg-transparent text-info hover:bg-info-solid hover:text-white",
  neutral:
    "border-2 border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background",
  cream:
    "border-2 border-background bg-transparent text-background hover:bg-background-secondary hover:text-espresso",
};

const ghost: Record<ButtonIntent, string> = {
  primary:
    "border-transparent bg-primary/20 text-primary hover:bg-primary hover:text-white",
  secondary:
    "border-transparent bg-secondary/20 text-secondary hover:bg-secondary hover:text-white",
  accent:
    "border-transparent bg-accent/20 text-accent-text hover:bg-accent hover:text-espresso",
  success:
    "border-transparent bg-success/20 text-success hover:bg-success hover:text-white",
  warning:
    "border-transparent bg-warning-solid/20 text-warning hover:bg-warning-solid hover:text-espresso",
  danger: "border-transparent bg-error/20 text-error hover:bg-error hover:text-white",
  info: "border-transparent bg-info/20 text-info hover:bg-info-solid hover:text-white",
  neutral:
    "border-transparent bg-foreground/10 text-foreground hover:bg-foreground hover:text-background",
  cream:
    "border-transparent bg-background-secondary/70 text-espresso hover:bg-background-secondary hover:text-espresso",
};

const link: Record<ButtonIntent, string> = {
  primary:
    "h-auto border-transparent bg-transparent p-0 text-primary underline-offset-4 hover:text-primary-hover hover:underline hover:scale-105",
  secondary:
    "h-auto border-transparent bg-transparent p-0 text-secondary underline-offset-4 hover:text-secondary-hover hover:underline hover:scale-105",
  accent:
    "h-auto border-transparent bg-transparent p-0 text-accent-text underline-offset-4 hover:text-accent-hover hover:underline hover:scale-105",
  success:
    "h-auto border-transparent bg-transparent p-0 text-success underline-offset-4 hover:underline hover:scale-105",
  warning:
    "h-auto border-transparent bg-transparent p-0 text-warning underline-offset-4 hover:underline hover:scale-105",
  danger:
    "h-auto border-transparent bg-transparent p-0 text-error underline-offset-4 hover:underline hover:scale-105",
  info: "h-auto border-transparent bg-transparent p-0 text-info underline-offset-4 hover:underline hover:scale-105",
  neutral:
    "h-auto border-transparent bg-transparent p-0 text-foreground underline-offset-4 hover:text-muted hover:underline hover:scale-105",
  cream:
    "h-auto border-transparent bg-transparent p-0 text-espresso underline-offset-4 hover:text-muted hover:underline hover:scale-105",
};

const iconLink: Record<ButtonIntent, string> = {
  primary:
    "border-transparent bg-transparent text-primary hover:scale-105 hover:text-primary-hover active:scale-100",
  secondary:
    "border-transparent bg-transparent text-secondary hover:scale-105 hover:text-secondary-hover active:scale-100",
  accent:
    "border-transparent bg-transparent text-accent hover:scale-105 hover:text-accent-hover active:scale-100",
  success:
    "border-transparent bg-transparent text-success hover:scale-105 hover:text-[color-mix(in_oklab,var(--color-success),black_12%)] active:scale-100",
  warning:
    "border-transparent bg-transparent text-warning hover:scale-105 hover:text-warning-solid active:scale-100",
  danger:
    "border-transparent bg-transparent text-error hover:scale-105 hover:text-[color-mix(in_oklab,var(--color-error),black_12%)] active:scale-100",
  info: "border-transparent bg-transparent text-info hover:scale-105 hover:text-info-solid active:scale-100",
  neutral:
    "border-transparent bg-transparent text-foreground hover:scale-105 hover:text-muted active:scale-100",
  cream:
    "border-transparent bg-transparent text-background-secondary hover:scale-105 hover:text-[color-mix(in_oklab,var(--color-background-secondary),white_45%)] active:scale-100",
};

const variants: Record<ButtonVariant, Record<ButtonIntent, string>> = {
  solid,
  outline,
  ghost,
  link,
  icon: solid,
  "icon-solid": solid,
  "icon-outline": outline,
  "icon-ghost": ghost,
  "icon-link": iconLink,
};

const disabledStyle =
  "cursor-not-allowed! border-transparent! bg-disabled-bg! text-disabled! hover:scale-100 hover:tracking-[0.16em]";

const loadingStyle = "pointer-events-none cursor-progress opacity-70";

const widths = {
  fit: "w-fit",
  full: "w-full",
};

function isIconVariant(variant: ButtonVariant) {
  return variant === "icon" || variant.startsWith("icon-");
}

export function ButtonStyle({
  variant = "solid",
  intent = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  loading = false,
  className,
}: ButtonStyleProps = {}) {
  const isIcon = isIconVariant(variant);

  return [
    baseStyle,
    isIcon ? iconSizes[size] : sizes[size],
    !isIcon && !variant.startsWith("link") && (fullWidth ? widths.full : widths.fit),
    variant === "link" && "h-auto px-0",
    disabled ? disabledStyle : variants[variant][intent],
    loading && loadingStyle,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
