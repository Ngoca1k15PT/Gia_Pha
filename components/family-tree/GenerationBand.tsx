"use client";

import { memo } from 'react';
import { cn } from '@/lib/utils';

interface GenerationBandProps {
  label: string;
  y: number;
  height: number;
  generation: number;
}

function GenerationBand({ label, y, height, generation }: GenerationBandProps) {
  const isEven = Math.abs(generation) % 2 === 0;
  
  return (
    <div
      className={cn(
        'absolute left-0 right-0 pointer-events-none',
        isEven ? 'bg-generation-band/30' : 'bg-generation-band/10'
      )}
      style={{
        top: y,
        height: height,
      }}
    >
      <div className="absolute left-4 top-2 flex items-center gap-2">
        <span className="font-display text-xs font-semibold text-muted-foreground/70 uppercase tracking-wider">
          {label}
        </span>
        <div className="h-px flex-1 bg-border/50" />
      </div>
    </div>
  );
}

export default memo(GenerationBand);

