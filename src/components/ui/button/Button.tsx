import type { ComponentProps, ReactNode } from "react";
import { ButtonStyle } from "./Button.styles";
import type {
  ButtonIconPosition,
  ButtonIconVariant,
  ButtonIntent,
  ButtonLook,
  ButtonSize,
  ButtonStyleProps,
  ButtonVariant,
} from "./Button.types";

export type {
  ButtonIconPosition,
  ButtonIconVariant,
  ButtonIntent,
  ButtonLook,
  ButtonSize,
  ButtonStyleProps,
  ButtonVariant,
};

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
  (| { variant: ButtonIconVariant; "aria-label": string }
    | { variant?: ButtonLook });

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function isIconVariant(
  variant: ButtonVariant,
): variant is ButtonIconVariant {
  return variant === "icon" || variant.startsWith("icon-");
}

export function buttonClasses(options: ButtonStyleProps = {}) {
  return ButtonStyle(options);
}

const iconSlotSize: Record<ButtonSize, string> = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
  xl: "size-5",
};

function Spinner({ size }: { size: ButtonSize }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "inline-block animate-spin rounded-full border-2 border-current border-r-transparent",
        iconSlotSize[size],
      )}
    />
  );
}

function ButtonIcon({ icon, size }: { icon: ReactNode; size: ButtonSize }) {
  return (
    <span className={cx("inline-flex shrink-0 [&>svg]:size-full", iconSlotSize[size])}>
      {icon}
    </span>
  );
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
}: ButtonProps) => {
  const iconNode = icon ? <ButtonIcon icon={icon} size={size} /> : null;
  const isIconOnly = isIconVariant(variant);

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
        disabled: disabled || loading,
        loading,
        className,
      })}
    >
      <span className={cx("contents", loading && "invisible")}>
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
        <span className="absolute inset-0 inline-flex items-center justify-center">
          {loadingIndicator ?? <Spinner size={size} />}
        </span>
      )}
    </button>
  );
};

export default Button;
