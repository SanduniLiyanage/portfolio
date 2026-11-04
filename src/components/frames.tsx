import Image from "next/image";
import type { Shot } from "@/content/projects";

type ImageProps = { shot: Shot; sizes: string; priority?: boolean; className?: string };

/** A screenshot, swapped for its dark-theme twin when the site is dark and one exists. */
export function ShotImage({ shot, sizes, priority = false, className = "" }: ImageProps) {
  const common = { width: shot.width, height: shot.height, sizes, priority, quality: shot.photo ? 90 : undefined };
  if (!shot.srcDark) {
    return <Image src={shot.src} alt={shot.alt} {...common} className={className} />;
  }
  return (
    <>
      <Image src={shot.src} alt={shot.alt} {...common} className={`dark:hidden ${className}`} />
      <Image src={shot.srcDark} alt={shot.alt} {...common} className={`hidden dark:block ${className}`} />
    </>
  );
}

/** A screenshot in the frame that suits it: a phone, a browser-sized screen, or a plain card. */
export function Framed({ shot, sizes, priority, className = "" }: ImageProps) {
  if (shot.frame === "phone") {
    return (
      <div className={`mx-auto w-full max-w-[300px] rounded-[44px] border border-[#3a332d] bg-[#0b0a09] p-[9px] shadow-[var(--shadow-device)] ${className}`}>
        <ShotImage shot={shot} sizes={sizes} priority={priority} className="h-auto w-full rounded-[36px]" />
      </div>
    );
  }
  if (shot.frame === "screen") {
    return (
      <div className={`overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow-card)] ${className}`}>
        <ShotImage shot={shot} sizes={sizes} priority={priority} className="h-auto w-full" />
      </div>
    );
  }
  if (shot.frame === "card") {
    return (
      <div className={`rounded-3xl border border-line bg-raised p-3 sm:p-4 ${className}`}>
        <ShotImage shot={shot} sizes={sizes} priority={priority} className="h-auto w-full rounded-2xl" />
      </div>
    );
  }
  return (
    <div className={`overflow-hidden rounded-3xl ${className}`}>
      <ShotImage shot={shot} sizes={sizes} priority={priority} className="h-auto w-full" />
    </div>
  );
}

export function FramedFigure({ shot, sizes, className = "" }: { shot: Shot; sizes: string; className?: string }) {
  return (
    <figure className={`flex flex-col gap-3 ${className}`}>
      <Framed shot={shot} sizes={sizes} />
      {shot.caption ? <figcaption className="text-sm leading-relaxed text-muted">{shot.caption}</figcaption> : null}
    </figure>
  );
}
