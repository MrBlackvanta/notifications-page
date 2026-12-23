import type { CSSProperties } from "react";

type UnreadBadgeProps = {
  count: number;
};

export default function UnreadBadge({ count }: UnreadBadgeProps) {
  return (
    <output
      aria-live="polite"
      className="relative grid h-6.25 min-w-8 place-items-center rounded-badge bg-blue px-1.5 text-body font-extrabold text-white"
    >
      <span
        aria-hidden="true"
        className="v-count"
        style={{ "--count": count } as CSSProperties}
      />
      <span className="sr-only">{`${count} unread`}</span>
    </output>
  );
}
