"use client";

import { FamilyTree } from '@/components/family-tree/FamilyTree';

export default function Home() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-background">
      <FamilyTree />
    </div>
  );
}
