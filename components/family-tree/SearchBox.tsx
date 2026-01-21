"use client";

import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { FamilyMember } from '@/data/familyData';

interface SearchBoxProps {
  members: FamilyMember[];
  onSelect: (member: FamilyMember) => void;
}

export function SearchBox({ members, onSelect }: SearchBoxProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<FamilyMember[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim().length > 0) {
      const filtered = members.filter(m =>
        m.fullName.toLowerCase().includes(query.toLowerCase()) ||
        m.roleLabel.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered.slice(0, 8));
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query, members]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (member: FamilyMember) => {
    onSelect(member);
    setQuery('');
    setIsOpen(false);
  };

  const sideColors = {
    paternal: 'bg-paternal',
    maternal: 'bg-maternal',
    direct: 'bg-direct',
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xs">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder="Tìm kiếm thành viên..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 pr-9 bg-card"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-card border rounded-lg shadow-lg overflow-hidden z-50"
          >
            <ul className="py-1">
              {results.map((member) => (
                <li key={member.id}>
                  <button
                    onClick={() => handleSelect(member)}
                    className="w-full px-4 py-2.5 text-left hover:bg-muted transition-colors flex items-center gap-3"
                  >
                    <div className={cn(
                      'w-2 h-2 rounded-full shrink-0',
                      sideColors[member.side]
                    )} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{member.fullName}</p>
                      <p className="text-xs text-muted-foreground">{member.roleLabel}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {isOpen && query.trim().length > 0 && results.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-card border rounded-lg shadow-lg p-4 z-50"
          >
            <p className="text-sm text-muted-foreground text-center">
              Không tìm thấy kết quả
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

