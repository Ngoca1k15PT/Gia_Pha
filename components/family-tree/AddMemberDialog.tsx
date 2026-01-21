"use client";

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FamilyData, FamilyMember, FamilySide, Gender } from '@/data/familyData';
import { UserPlus, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from '@/hooks/use-toast';

interface AddMemberDialogProps {
  familyData: FamilyData;
  onAddMember: (member: FamilyMember) => void;
}

const roleOptions: Record<Gender, Record<FamilySide, string[]>> = {
  male: {
    paternal: ['Ông cố nội', 'Ông nội', 'Bác', 'Chú', 'Anh họ', 'Em họ', 'Cháu trai'],
    maternal: ['Ông cố ngoại', 'Ông ngoại', 'Cậu', 'Dượng', 'Anh họ', 'Em họ', 'Cháu trai'],
    direct: ['Bố', 'Anh trai', 'Em trai', 'Chồng', 'Con trai', 'Cháu trai'],
  },
  female: {
    paternal: ['Bà cố nội', 'Bà nội', 'Bác gái', 'Thím', 'Chị họ', 'Em họ', 'Cháu gái'],
    maternal: ['Bà cố ngoại', 'Bà ngoại', 'Mợ', 'Dì', 'Chị họ', 'Em họ', 'Cháu gái'],
    direct: ['Mẹ', 'Chị gái', 'Em gái', 'Vợ', 'Con gái', 'Cháu gái', 'Chị dâu', 'Em dâu'],
  },
};

const generationOptions = [
  { value: '-3', label: 'Đời Cố (Cụ)' },
  { value: '-2', label: 'Đời Ông Bà' },
  { value: '-1', label: 'Đời Cha Mẹ' },
  { value: '0', label: 'Đời Mình' },
  { value: '1', label: 'Đời Con' },
  { value: '2', label: 'Đời Cháu' },
];

export function AddMemberDialog({ familyData, onAddMember }: AddMemberDialogProps) {
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState<Gender>('male');
  const [side, setSide] = useState<FamilySide>('direct');
  const [roleLabel, setRoleLabel] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [deathYear, setDeathYear] = useState('');
  const [notes, setNotes] = useState('');
  const [generation, setGeneration] = useState('0');
  const [selectedParentIds, setSelectedParentIds] = useState<string[]>([]);
  const [selectedSpouseIds, setSelectedSpouseIds] = useState<string[]>([]);

  const availableRoles = useMemo(() => {
    return roleOptions[gender][side];
  }, [gender, side]);

  const potentialParents = useMemo(() => {
    const gen = parseInt(generation);
    return familyData.members.filter(m => m.generation === gen - 1);
  }, [familyData.members, generation]);

  const potentialSpouses = useMemo(() => {
    const gen = parseInt(generation);
    return familyData.members.filter(m => m.generation === gen && m.gender !== gender);
  }, [familyData.members, generation, gender]);

  const resetForm = () => {
    setFullName('');
    setGender('male');
    setSide('direct');
    setRoleLabel('');
    setBirthYear('');
    setDeathYear('');
    setNotes('');
    setGeneration('0');
    setSelectedParentIds([]);
    setSelectedSpouseIds([]);
  };

  const handleSubmit = () => {
    if (!fullName.trim()) {
      toast({
        title: 'Lỗi',
        description: 'Vui lòng nhập họ tên',
        variant: 'destructive',
      });
      return;
    }

    if (!roleLabel.trim()) {
      toast({
        title: 'Lỗi',
        description: 'Vui lòng chọn vai trò',
        variant: 'destructive',
      });
      return;
    }

    const newId = `member_${Date.now()}`;
    const newMember: FamilyMember = {
      id: newId,
      fullName: fullName.trim(),
      gender,
      side,
      roleLabel: roleLabel.trim(),
      birthYear: birthYear ? parseInt(birthYear) : undefined,
      deathYear: deathYear ? parseInt(deathYear) : undefined,
      notes: notes.trim() || undefined,
      parentIds: selectedParentIds,
      spouseIds: selectedSpouseIds,
      generation: parseInt(generation),
    };

    onAddMember(newMember);
    toast({
      title: 'Thành công',
      description: `Đã thêm ${fullName} vào gia phả`,
    });
    resetForm();
    setOpen(false);
  };

  const toggleParent = (id: string) => {
    setSelectedParentIds(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const toggleSpouse = (id: string) => {
    setSelectedSpouseIds(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <UserPlus className="h-4 w-4" />
          Thêm thành viên
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Thêm thành viên mới</DialogTitle>
          <DialogDescription>
            Điền thông tin để thêm thành viên mới vào gia phả
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="grid gap-4 py-4">
            {/* Full Name */}
            <div className="grid gap-2">
              <Label htmlFor="fullName">Họ và tên *</Label>
              <Input
                id="fullName"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="Nguyễn Văn A"
              />
            </div>

            {/* Gender & Side */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Giới tính</Label>
                <Select value={gender} onValueChange={(v: Gender) => setGender(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Nam</SelectItem>
                    <SelectItem value="female">Nữ</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Nhánh</Label>
                <Select value={side} onValueChange={(v: FamilySide) => setSide(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="direct">Trực hệ</SelectItem>
                    <SelectItem value="paternal">Bên nội</SelectItem>
                    <SelectItem value="maternal">Bên ngoại</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Role & Generation */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Vai trò *</Label>
                <Select value={roleLabel} onValueChange={setRoleLabel}>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn vai trò" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableRoles.map(role => (
                      <SelectItem key={role} value={role}>
                        {role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Thế hệ</Label>
                <Select value={generation} onValueChange={setGeneration}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {generationOptions.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Birth & Death Year */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="birthYear">Năm sinh</Label>
                <Input
                  id="birthYear"
                  type="number"
                  value={birthYear}
                  onChange={e => setBirthYear(e.target.value)}
                  placeholder="1990"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="deathYear">Năm mất</Label>
                <Input
                  id="deathYear"
                  type="number"
                  value={deathYear}
                  onChange={e => setDeathYear(e.target.value)}
                  placeholder="(để trống nếu còn sống)"
                />
              </div>
            </div>

            {/* Parents Selection */}
            {potentialParents.length > 0 && (
              <div className="grid gap-2">
                <Label>Cha mẹ</Label>
                <div className="flex flex-wrap gap-2">
                  {potentialParents.map(parent => (
                    <Badge
                      key={parent.id}
                      variant={selectedParentIds.includes(parent.id) ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => toggleParent(parent.id)}
                    >
                      {parent.fullName}
                      {selectedParentIds.includes(parent.id) && (
                        <X className="ml-1 h-3 w-3" />
                      )}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Spouse Selection */}
            {potentialSpouses.length > 0 && (
              <div className="grid gap-2">
                <Label>Vợ/Chồng</Label>
                <div className="flex flex-wrap gap-2">
                  {potentialSpouses.map(spouse => (
                    <Badge
                      key={spouse.id}
                      variant={selectedSpouseIds.includes(spouse.id) ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => toggleSpouse(spouse.id)}
                    >
                      {spouse.fullName}
                      {selectedSpouseIds.includes(spouse.id) && (
                        <X className="ml-1 h-3 w-3" />
                      )}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="grid gap-2">
              <Label htmlFor="notes">Ghi chú</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Thông tin thêm về thành viên này..."
                rows={3}
              />
            </div>
          </div>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Hủy
          </Button>
          <Button onClick={handleSubmit}>Thêm thành viên</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

