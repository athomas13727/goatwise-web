"use client";

import { useMemo } from "react";
import { assetPath } from "@/lib/asset-path";
import { DIAGRAM_ASPECT, GOAT_PARTS } from "@/lib/goat-parts";
import type { GoatPartId } from "@/lib/types";

export function GoatPartDiagram({ targetPart }: { targetPart: GoatPartId }) {
  const part = GOAT_PARTS[targetPart];
  const point = part.diagramPoint;
  const diagramSrc = assetPath("/goat-parts-diagram.png");

  // Place arrow so tip lands on the part; shaft sits slightly offset.
  const arrow = useMemo(() => {
    const fromRight = point.x > 0.5;
    const labelX = fromRight
      ? Math.min(0.95, point.x + 0.12)
      : Math.max(0.05, point.x - 0.12);
    const labelY = Math.max(0.05, point.y - 0.12);
    return { labelX, labelY, fromRight };
  }, [point.x, point.y]);

  return (
    <div className="overflow-hidden rounded-xl bg-white">
      <div
        className="relative w-full"
        style={{ aspectRatio: `${DIAGRAM_ASPECT}` }}
      >
        {/* Plain img so GitHub Pages basePath is applied reliably */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={diagramSrc}
          alt={`Dairy goat diagram with pointer to ${part.displayName}`}
          className="absolute inset-0 h-full w-full object-contain p-1.5"
          width={1448}
          height={1086}
          decoding="async"
        />
        {/* Pointer line + arrow tip */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <marker
              id={`arrowhead-${targetPart}`}
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L6,3 L0,6 Z" fill="var(--coral)" />
            </marker>
          </defs>
          <line
            x1={arrow.labelX * 100}
            y1={arrow.labelY * 100}
            x2={point.x * 100}
            y2={point.y * 100}
            stroke="var(--coral)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
            markerEnd={`url(#arrowhead-${targetPart})`}
          />
          <circle
            cx={arrow.labelX * 100}
            cy={arrow.labelY * 100}
            r="1.8"
            fill="var(--coral)"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <p className="border-t border-black/5 px-3 py-2 text-xs font-bold text-[var(--muted)]">
        Dairy goat parts
      </p>
    </div>
  );
}
