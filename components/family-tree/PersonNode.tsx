"use client";

import { memo } from 'react';
import { Handle, Position, type Node } from '@xyflow/react';
import { motion } from 'framer-motion';
import { User, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FamilyMember, FamilySide } from '@/data/familyData';

export interface PersonNodeData extends Record<string, unknown> {
  member: FamilyMember;
  isHighlighted: boolean;
  isDimmed: boolean;
  isSelected: boolean;
}

export type PersonNodeType = Node<PersonNodeData, 'person'>;

const sideStyles: Record<FamilySide, string> = {
  paternal: 'bg-paternal-bg border-paternal-border text-paternal-foreground hover:border-paternal',
  maternal: 'bg-maternal-bg border-maternal-border text-maternal-foreground hover:border-maternal',
  direct: 'bg-direct-bg border-direct-border text-direct-foreground hover:border-direct',
};

const sideAccents: Record<FamilySide, string> = {
  paternal: 'bg-paternal',
  maternal: 'bg-maternal',
  direct: 'bg-direct',
};

interface PersonNodeProps {
  data: PersonNodeData;
}

function PersonNode({ data }: PersonNodeProps) {
  const { member, isHighlighted, isDimmed, isSelected } = data;

  return (
    <>
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-edge-parent !w-2 !h-2 !border-0"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ 
          opacity: isDimmed ? 0.3 : 1, 
          scale: isSelected ? 1.05 : 1,
        }}
        whileHover={{ scale: isDimmed ? 1 : 1.02 }}
        transition={{ duration: 0.2 }}
        className={cn(
          'relative min-w-[140px] max-w-[180px] rounded-lg border-2 shadow-md cursor-pointer transition-all duration-200',
          sideStyles[member.side],
          isHighlighted && 'ring-2 ring-primary ring-offset-2',
          isSelected && 'ring-2 ring-primary ring-offset-2 shadow-lg animate-node-pulse',
        )}
      >
        {/* Side indicator bar */}
        <div className={cn(
          'absolute top-0 left-0 right-0 h-1 rounded-t-md',
          sideAccents[member.side]
        )} />

        <div className="p-3 pt-4">
          {/* Avatar */}
          <div className="flex justify-center mb-2">
            <div className={cn(
              'w-10 h-10 rounded-full flex items-center justify-center',
              member.gender === 'male' ? 'bg-blue-100' : 'bg-pink-100'
            )}>
              {member.photoUrl ? (
                <img 
                  src={member.photoUrl} 
                  alt={member.fullName}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <User className={cn(
                  'w-5 h-5',
                  member.gender === 'male' ? 'text-blue-600' : 'text-pink-600'
                )} />
              )}
            </div>
          </div>

          {/* Name */}
          <h3 className="font-display font-semibold text-sm text-center leading-tight mb-1 line-clamp-2">
            {member.fullName}
          </h3>

          {/* Role Label */}
          <p className={cn(
            'text-xs text-center font-medium px-2 py-0.5 rounded-full mx-auto w-fit',
            sideAccents[member.side],
            member.side === 'paternal' && 'text-paternal-foreground',
            member.side === 'maternal' && 'text-maternal-foreground',
            member.side === 'direct' && 'text-direct-foreground',
          )}>
            {member.roleLabel}
          </p>

          {/* Life years */}
          {(member.birthYear || member.deathYear) && (
            <p className="text-[10px] text-center mt-1.5 opacity-70">
              {member.birthYear && member.birthYear}
              {member.birthYear && member.deathYear && ' - '}
              {member.deathYear && member.deathYear}
              {member.birthYear && !member.deathYear && ' - nay'}
            </p>
          )}

          {/* Spouse indicator */}
          {member.spouseIds.length > 0 && (
            <div className="absolute -right-1 top-1/2 -translate-y-1/2">
              <Heart className="w-3 h-3 text-edge-spouse fill-edge-spouse" />
            </div>
          )}
        </div>
      </motion.div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-edge-parent !w-2 !h-2 !border-0"
      />
    </>
  );
}

export default memo(PersonNode);

