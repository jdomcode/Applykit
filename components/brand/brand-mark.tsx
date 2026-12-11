import type { ReactNode } from "react";

type BrandMarkProps = Readonly<{
  compact?: boolean;
  className?: string;
  caption?: ReactNode;
}>;

export function BrandMark({ compact = false, className = "", caption }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`.trim()}>
      {/* Native image serves the same lightweight icon as the static calculator shell. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.svg" alt="" width={38} height={38} className="size-[38px] shrink-0" />
      {!compact ? (
        <span className="flex flex-col">
          <span className="text-base font-semibold tracking-tight text-slate-950">ApplyKit</span>
          {caption ? <span className="text-xs text-slate-500">{caption}</span> : null}
        </span>
      ) : null}
    </span>
  );
}
