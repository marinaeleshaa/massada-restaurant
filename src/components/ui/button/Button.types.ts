export type ButtonLook = "solid" | "outline" | "ghost" | "link";
export type ButtonIconVariant =
  | "icon"
  | "icon-solid"
  | "icon-outline"
  | "icon-ghost"
  | "icon-link";
export type ButtonVariant = ButtonLook | ButtonIconVariant;
export type ButtonIntent =
  | "primary"
  | "secondary"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "cream";
export type ButtonSize = "sm" | "md" | "lg" | "xl";
export type ButtonIconPosition = "left" | "right";

export type ButtonStyleProps = {
  variant?: ButtonVariant;
  intent?: ButtonIntent;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
};
