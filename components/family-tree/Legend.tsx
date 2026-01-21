"use client";

import { Heart, ArrowDown } from 'lucide-react';

export function Legend() {
  return (
    <div className="bg-card/90 backdrop-blur border rounded-lg p-4 shadow-md">
      <h4 className="font-display font-semibold text-sm mb-3">Chú thích</h4>
      
      <div className="space-y-2.5">
        {/* Side colors */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-paternal" />
            <span className="text-xs">Bên Nội (Paternal)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-maternal" />
            <span className="text-xs">Bên Ngoại (Maternal)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-direct" />
            <span className="text-xs">Trực hệ (Direct)</span>
          </div>
        </div>

        <div className="border-t pt-2 space-y-1.5">
          {/* Edge types */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-0.5 bg-edge-parent" />
            <ArrowDown className="w-3 h-3 text-edge-parent" />
            <span className="text-xs">Quan hệ cha mẹ - con</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-0.5 border-t-2 border-dashed border-edge-spouse" />
            <Heart className="w-3 h-3 text-edge-spouse" />
            <span className="text-xs">Quan hệ vợ chồng</span>
          </div>
        </div>
      </div>
    </div>
  );
}

