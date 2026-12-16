import Image from "next/image";

type MoreToEnjoyCardProps = {
  title: string;
  category: string;
  image: string;
  /** Controls the image box size (aspect ratio or min height). */
  imageClassName?: string;
  className?: string;
};

export default function MoreToEnjoyCard({
  title,
  category,
  image,
  imageClassName = "aspect-[4/3]",
  className = "",
}: MoreToEnjoyCardProps) {
  return (
    <article
      className={`flex flex-col gap-3 rounded-xl border border-espresso/70 bg-surface p-3 sm:p-4 ${className}`}
    >
      <div
        className={`relative w-full overflow-hidden rounded-lg ${imageClassName}`}
      >
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col">
        <h3 className="text-xl! font-bold text-foreground">{title}</h3>
        <p className="text-caption text-accent-text">{category}</p>
      </div>
    </article>
  );
}
