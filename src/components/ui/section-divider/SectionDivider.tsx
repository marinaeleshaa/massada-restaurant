export type SectionDividerDirection = "up" | "down";
export type SectionDividerPosition = "top" | "bottom";
export type SectionDividerIntent =
  | "primary"
  | "secondary"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "cream";

type SectionDividerProps = {
  direction?: SectionDividerDirection;
  position?: SectionDividerPosition;
  intent?: SectionDividerIntent;
  className?: string;
};

const WAVE_BACK =
  "M0 120L0 63.8L30 81.7L60 84.1L90 69.6L120 81.3L150 96.5L180 75.2L210 89.6L240 102.4L270 76.7L300 102.7L330 107.8L360 100.1L390 89.7L420 98.9L450 100.6L480 93.2L510 112.5L540 90.3L570 100.2L600 91.7L630 75.6L660 94.1L690 90.5L720 87.5L750 85.4L780 72.8L810 68.8L840 70.8L870 83.5L900 87.8L930 76.7L960 96.5L990 80.4L1020 90.8L1050 105.5L1080 98.5L1110 117.4L1140 109.3L1170 114.5L1200 113.7L1230 109.6L1260 90.7L1290 77.2L1320 101.6L1350 93.4L1380 97.7L1410 98.6L1440 85L1440 120Z";

const WAVE_FRONT =
  "M0 120L0 80.4L30 94.7L60 109L90 88.1L120 97.7L150 113.2L180 94.8L210 91L240 114.1L270 113.9L300 112L330 109.5L360 107.2L390 88.4L420 91.2L450 80.6L480 102L510 94.1L540 95.6L570 75.2L600 86.5L630 89.9L660 75.8L690 96L720 82.3L750 110.3L780 90.6L810 90.4L840 89.6L870 94L900 103.4L930 106.6L960 104.8L990 107.5L1020 107.6L1050 106.1L1080 90.5L1110 82.9L1140 100.6L1170 75.2L1200 80.8L1230 81.3L1260 81.5L1290 73.3L1320 96.8L1350 84.2L1380 88L1410 84.2L1440 88.8L1440 120Z";

const INTENT_CLASS: Record<SectionDividerIntent, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-accent",
  success: "text-success",
  warning: "text-warning-solid",
  danger: "text-error",
  info: "text-info-solid",
  neutral: "text-foreground",
  cream: "text-background",
};

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

const WAVE_VIEWBOX_HEIGHT = 120;

function getPathPoints(path: string) {
  const values = [...path.matchAll(/-?\d*\.?\d+/g)].map((match) =>
    Number(match[0]),
  );
  const points: Array<{ x: number; y: number }> = [];

  for (let index = 0; index < values.length; index += 2) {
    points.push({ x: values[index], y: values[index + 1] });
  }

  return points;
}

const WAVE_PEAK_Y = Math.min(
  ...getPathPoints(WAVE_BACK).map((point) => point.y),
  ...getPathPoints(WAVE_FRONT).map((point) => point.y),
);
const WAVE_FILLED_HEIGHT = Math.ceil(WAVE_VIEWBOX_HEIGHT - WAVE_PEAK_Y);

function waveClipPath(path: string, flipY: boolean) {
  const points = getPathPoints(path).map((point) => {
    const x = (point.x / 1440) * 100;
    const filledY = flipY
      ? WAVE_VIEWBOX_HEIGHT - point.y
      : point.y - WAVE_PEAK_Y;
    const y = (filledY / WAVE_FILLED_HEIGHT) * 100;

    return `${x}% ${y}%`;
  });

  return `polygon(${points.join(", ")})`;
}

export default function SectionDivider({
  direction = "up",
  intent = "primary",
  className,
}: SectionDividerProps) {
  const looksDown = direction === "down";

  return (
    <div
      aria-hidden="true"
      className={cx(
        "relative block w-full",
        INTENT_CLASS[intent],
        className,
      )}
      style={{ height: WAVE_FILLED_HEIGHT }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-current opacity-70"
          style={{ clipPath: waveClipPath(WAVE_BACK, looksDown) }}
        />
        <div
          className="absolute inset-0 bg-current"
          style={{ clipPath: waveClipPath(WAVE_FRONT, looksDown) }}
        />
      </div>
      {/* Covers subpixel gaps against adjacent solid sections */}
      <div
        className={cx(
          "absolute inset-x-0 h-[3px] bg-current",
          looksDown ? "-top-px" : "-bottom-px",
        )}
      />
    </div>
  );
}
