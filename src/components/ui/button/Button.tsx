import type { ComponentProps, ReactNode } from "react";
import "./button.css";

export type ButtonVariant = "solid" | "outline" | "ghost" | "link" | "icon";
export type ButtonIntent =
  | "primary"
  | "secondary"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral";
export type ButtonSize = "sm" | "md" | "lg" | "xl";
export type ButtonIconPosition = "left" | "right";

type ButtonOwnProps = {
  intent?: ButtonIntent;
  size?: ButtonSize;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPosition?: ButtonIconPosition;
  loading?: boolean;
  loadingIndicator?: ReactNode;
};

export type ButtonProps = Omit<ComponentProps<"button">, keyof ButtonOwnProps> &
  ButtonOwnProps &
  (| { variant: "icon"; "aria-label": string }
    | { variant?: Exclude<ButtonVariant, "icon"> });

type StyleOptions = {
  variant?: ButtonVariant;
  intent?: ButtonIntent;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
};

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function buttonClasses({
  variant = "solid",
  intent = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  className,
}: StyleOptions = {}) {
  const look = variant === "icon" ? "solid" : variant;

  return cx(
    "btn",
    `btn-${look}`,
    `btn-${size}`,
    disabled ? "btn-tone-disabled" : `btn-tone-${intent}`,
    variant === "icon" && "btn-icon",
    fullWidth && "btn-full",
    className,
  );
}

function Spinner() {
  return <span aria-hidden="true" className="btn-spinner" />;
}

function ButtonIcon({ icon }: { icon: ReactNode }) {
  return <span className="btn-icon-slot">{icon}</span>;
}

const Button = ({
  variant = "solid",
  intent = "primary",
  size = "md",
  fullWidth = false,
  icon,
  iconPosition = "left",
  loading = false,
  loadingIndicator,
  disabled = false,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps)=> {
  const iconNode = icon ? <ButtonIcon icon={icon} /> : null;
  const isIconOnly = variant === "icon";

  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({
        variant,
        intent,
        size,
        fullWidth,
        disabled,
        className,
      })}
    >
      <span className={cx("btn-content", loading && "btn-content-hidden")}>
        {isIconOnly ? (
          (iconNode ?? children)
        ) : (
          <>
            {iconPosition === "left" && iconNode}
            {children}
            {iconPosition === "right" && iconNode}
          </>
        )}
      </span>

      {loading && (
        <span className="btn-loading">
          {loadingIndicator ?? <Spinner />}
        </span>
      )}
    </button>
  );
}

export default Button;
