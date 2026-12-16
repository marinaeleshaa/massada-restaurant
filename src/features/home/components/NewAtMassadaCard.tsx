import Image from "next/image";

export type NewAtMassadaCardPrice = {
  label?: string;
  value: string;
};

type NewAtMassadaCardProps = {
  title: string;
  image: string;
  prices: NewAtMassadaCardPrice[];
  className?: string;
};

export default function NewAtMassadaCard({
  title,
  image,
  prices,
  className = "",
}: NewAtMassadaCardProps) {
  return (
    <article className={`flex flex-col gap-3 ${className}`}>
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-sm">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 30vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col gap-1 border-t border-accent/60 pt-3">
        <h3 className="text-2xl! font-bold text-background">{title}</h3>

        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-caption text-accent">
          {prices.map((price) => (
            <span key={`${price.label ?? "price"}-${price.value}`}>
              {price.label ? `${price.label}: ` : null}
              {price.value}
            </span>
          ))}
        </p>
      </div>
    </article>
  );
}
