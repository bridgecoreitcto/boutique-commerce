import React from "react";
import { LotusIcon } from "./LotusIcon";

export interface SwarnaLotusEmblemProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number;
}

/**
 * Royal Swarna Lotus Emblem component featuring the exact 7-petal silhouette
 * with subtle ambient gold glow and framing.
 */
export function SwarnaLotusEmblem({
  size = 80,
  className = "",
  ...props
}: SwarnaLotusEmblemProps) {
  return (
    <div
      className={`inline-flex flex-col items-center justify-center text-[var(--color-accent)] ${className}`}
      {...props}
    >
      <LotusIcon size={size} className="drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)] filter" />
    </div>
  );
}
