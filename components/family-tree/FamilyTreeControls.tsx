"use client";

import { ZoomIn, ZoomOut, Maximize, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface FamilyTreeControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitView: () => void;
  onReset: () => void;
}

export function FamilyTreeControls({ 
  onZoomIn, 
  onZoomOut, 
  onFitView, 
  onReset 
}: FamilyTreeControlsProps) {
  return (
    <div className="flex flex-col gap-1 bg-card border rounded-lg p-1 shadow-md">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onZoomIn} className="h-8 w-8">
            <ZoomIn className="w-4 h-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">Phóng to</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onZoomOut} className="h-8 w-8">
            <ZoomOut className="w-4 h-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">Thu nhỏ</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onFitView} className="h-8 w-8">
            <Maximize className="w-4 h-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">Xem toàn bộ</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={onReset} className="h-8 w-8">
            <RotateCcw className="w-4 h-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">Đặt lại</TooltipContent>
      </Tooltip>
    </div>
  );
}

