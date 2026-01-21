"use client";

import { X, User, Calendar, Heart, Users, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  FamilyMember, 
  FamilyData, 
  getParents, 
  getSpouses, 
  getChildren, 
  getSiblings 
} from '@/data/familyData';

interface PersonDrawerProps {
  member: FamilyMember | null;
  familyData: FamilyData;
  isOpen: boolean;
  onClose: () => void;
  onSelectMember: (id: string) => void;
}

const sideLabels = {
  paternal: 'Bên Nội',
  maternal: 'Bên Ngoại',
  direct: 'Trực hệ',
};

const sideBadgeStyles = {
  paternal: 'bg-paternal text-paternal-foreground',
  maternal: 'bg-maternal text-maternal-foreground',
  direct: 'bg-direct text-direct-foreground',
};

export function PersonDrawer({ 
  member, 
  familyData, 
  isOpen, 
  onClose, 
  onSelectMember 
}: PersonDrawerProps) {
  if (!member) return null;

  const parents = getParents(familyData, member);
  const spouses = getSpouses(familyData, member);
  const children = getChildren(familyData, member);
  const siblings = getSiblings(familyData, member);

  const RelativeButton = ({ relative, label }: { relative: FamilyMember; label?: string }) => (
    <button
      onClick={() => onSelectMember(relative.id)}
      className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors text-left w-full group"
    >
      <div className={cn(
        'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
        relative.gender === 'male' ? 'bg-blue-100' : 'bg-pink-100'
      )}>
        <User className={cn(
          'w-4 h-4',
          relative.gender === 'male' ? 'text-blue-600' : 'text-pink-600'
        )} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm truncate group-hover:text-primary transition-colors">
          {relative.fullName}
        </p>
        <p className="text-xs text-muted-foreground">
          {label || relative.roleLabel}
        </p>
      </div>
    </button>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-card border-l shadow-2xl z-50"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-start justify-between p-6 border-b">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={cn(
                      'px-2 py-0.5 rounded-full text-xs font-medium',
                      sideBadgeStyles[member.side]
                    )}>
                      {sideLabels[member.side]}
                    </span>
                    <span className={cn(
                      'px-2 py-0.5 rounded-full text-xs font-medium',
                      member.gender === 'male' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-pink-100 text-pink-700'
                    )}>
                      {member.gender === 'male' ? 'Nam' : 'Nữ'}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold">{member.fullName}</h2>
                  <p className="text-muted-foreground">{member.roleLabel}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="shrink-0"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Content */}
              <ScrollArea className="flex-1">
                <div className="p-6 space-y-6">
                  {/* Avatar & Life Info */}
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      'w-20 h-20 rounded-2xl flex items-center justify-center shrink-0',
                      member.gender === 'male' ? 'bg-blue-100' : 'bg-pink-100'
                    )}>
                      {member.photoUrl ? (
                        <img 
                          src={member.photoUrl} 
                          alt={member.fullName}
                          className="w-full h-full rounded-2xl object-cover"
                        />
                      ) : (
                        <User className={cn(
                          'w-10 h-10',
                          member.gender === 'male' ? 'text-blue-600' : 'text-pink-600'
                        )} />
                      )}
                    </div>
                    <div className="space-y-2">
                      {member.birthYear && (
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span>
                            Sinh năm {member.birthYear}
                            {member.deathYear ? ` - Mất năm ${member.deathYear}` : ''}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Notes */}
                  {member.notes && (
                    <div className="bg-muted rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium text-sm">Ghi chú</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {member.notes}
                      </p>
                    </div>
                  )}

                  <Separator />

                  {/* Parents */}
                  {parents.length > 0 && (
                    <div>
                      <h3 className="font-display font-semibold mb-3 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Cha Mẹ
                      </h3>
                      <div className="space-y-1">
                        {parents.map(parent => (
                          <RelativeButton key={parent.id} relative={parent} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Spouses */}
                  {spouses.length > 0 && (
                    <div>
                      <h3 className="font-display font-semibold mb-3 flex items-center gap-2">
                        <Heart className="w-4 h-4" />
                        {member.gender === 'male' ? 'Vợ' : 'Chồng'}
                      </h3>
                      <div className="space-y-1">
                        {spouses.map(spouse => (
                          <RelativeButton key={spouse.id} relative={spouse} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Children */}
                  {children.length > 0 && (
                    <div>
                      <h3 className="font-display font-semibold mb-3 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Con cái ({children.length})
                      </h3>
                      <div className="space-y-1">
                        {children.map(child => (
                          <RelativeButton key={child.id} relative={child} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Siblings */}
                  {siblings.length > 0 && (
                    <div>
                      <h3 className="font-display font-semibold mb-3 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Anh chị em ({siblings.length})
                      </h3>
                      <div className="space-y-1">
                        {siblings.map(sibling => (
                          <RelativeButton key={sibling.id} relative={sibling} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

