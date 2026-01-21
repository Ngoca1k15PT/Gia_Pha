export type FamilySide = 'paternal' | 'maternal' | 'direct';
export type Gender = 'male' | 'female';

export interface FamilyMember {
  id: string;
  fullName: string;
  gender: Gender;
  side: FamilySide;
  roleLabel: string;
  birthYear?: number;
  deathYear?: number;
  notes?: string;
  photoUrl?: string;
  parentIds: string[];
  spouseIds: string[];
  generation: number; // 0 = user, -1 = parents, -2 = grandparents, etc.
}

export interface FamilyData {
  members: FamilyMember[];
}

// Sample Vietnamese family data
export const sampleFamilyData: FamilyData = {
  members: [
    // PATERNAL SIDE - Generation -3 (Great-grandparents)
    {
      id: 'pgggf',
      fullName: 'Nguyễn Văn Cố',
      gender: 'male',
      side: 'paternal',
      roleLabel: 'Cố nội',
      birthYear: 1910,
      deathYear: 1985,
      notes: 'Người sáng lập dòng họ tại Hà Nội',
      parentIds: [],
      spouseIds: ['pgggm'],
      generation: -3,
    },
    {
      id: 'pgggm',
      fullName: 'Trần Thị Cố',
      gender: 'female',
      side: 'paternal',
      roleLabel: 'Cố nội',
      birthYear: 1915,
      deathYear: 1990,
      parentIds: [],
      spouseIds: ['pgggf'],
      generation: -3,
    },

    // PATERNAL SIDE - Generation -2 (Grandparents + Grand-uncle)
    {
      id: 'pgf',
      fullName: 'Nguyễn Văn Nội',
      gender: 'male',
      side: 'paternal',
      roleLabel: 'Ông nội',
      birthYear: 1940,
      deathYear: 2018,
      notes: 'Giáo viên về hưu, yêu thích làm vườn',
      parentIds: ['pgggf', 'pgggm'],
      spouseIds: ['pgm'],
      generation: -2,
    },
    {
      id: 'pgm',
      fullName: 'Lê Thị Nội',
      gender: 'female',
      side: 'paternal',
      roleLabel: 'Bà nội',
      birthYear: 1945,
      notes: 'Nổi tiếng với món phở gia truyền',
      parentIds: [],
      spouseIds: ['pgf'],
      generation: -2,
    },
    {
      id: 'pgu',
      fullName: 'Nguyễn Văn Chú',
      gender: 'male',
      side: 'paternal',
      roleLabel: 'Ông chú nội',
      birthYear: 1943,
      deathYear: 2020,
      notes: 'Em trai ông nội, từng là bộ đội',
      parentIds: ['pgggf', 'pgggm'],
      spouseIds: ['pguw'],
      generation: -2,
    },
    {
      id: 'pguw',
      fullName: 'Phạm Thị Thím',
      gender: 'female',
      side: 'paternal',
      roleLabel: 'Bà thím nội',
      birthYear: 1946,
      parentIds: [],
      spouseIds: ['pgu'],
      generation: -2,
    },

    // PATERNAL SIDE - Generation -1 (Parents, Uncles, Aunts)
    {
      id: 'father',
      fullName: 'Nguyễn Văn Cha',
      gender: 'male',
      side: 'direct',
      roleLabel: 'Bố',
      birthYear: 1970,
      notes: 'Kỹ sư xây dựng, yêu thích đọc sách',
      parentIds: ['pgf', 'pgm'],
      spouseIds: ['mother'],
      generation: -1,
    },
    {
      id: 'puncle1',
      fullName: 'Nguyễn Văn Bác',
      gender: 'male',
      side: 'paternal',
      roleLabel: 'Bác',
      birthYear: 1965,
      notes: 'Anh trai của bố',
      parentIds: ['pgf', 'pgm'],
      spouseIds: ['paunt1w'],
      generation: -1,
    },
    {
      id: 'paunt1w',
      fullName: 'Hoàng Thị Bác',
      gender: 'female',
      side: 'paternal',
      roleLabel: 'Bác gái',
      birthYear: 1968,
      parentIds: [],
      spouseIds: ['puncle1'],
      generation: -1,
    },
    {
      id: 'puncle2',
      fullName: 'Nguyễn Văn Chú',
      gender: 'male',
      side: 'paternal',
      roleLabel: 'Chú',
      birthYear: 1975,
      notes: 'Em trai của bố, bác sĩ',
      parentIds: ['pgf', 'pgm'],
      spouseIds: ['paunt2w'],
      generation: -1,
    },
    {
      id: 'paunt2w',
      fullName: 'Vũ Thị Thím',
      gender: 'female',
      side: 'paternal',
      roleLabel: 'Thím',
      birthYear: 1978,
      parentIds: [],
      spouseIds: ['puncle2'],
      generation: -1,
    },

    // MATERNAL SIDE - Generation -2 (Grandparents)
    {
      id: 'mgf',
      fullName: 'Trần Văn Ngoại',
      gender: 'male',
      side: 'maternal',
      roleLabel: 'Ông ngoại',
      birthYear: 1938,
      notes: 'Thương gia thành đạt, người khởi xướng họp mặt gia đình hàng năm',
      parentIds: [],
      spouseIds: ['mgm'],
      generation: -2,
    },
    {
      id: 'mgm',
      fullName: 'Phạm Thị Ngoại',
      gender: 'female',
      side: 'maternal',
      roleLabel: 'Bà ngoại',
      birthYear: 1942,
      notes: 'Nghệ nhân thêu thùa, dạy cháu nấu ăn',
      parentIds: [],
      spouseIds: ['mgf'],
      generation: -2,
    },

    // MATERNAL SIDE - Generation -1 (Parents, Uncles, Aunts)
    {
      id: 'mother',
      fullName: 'Trần Thị Mẹ',
      gender: 'female',
      side: 'direct',
      roleLabel: 'Mẹ',
      birthYear: 1972,
      notes: 'Giáo viên dạy văn, yêu thích nấu ăn',
      parentIds: ['mgf', 'mgm'],
      spouseIds: ['father'],
      generation: -1,
    },
    {
      id: 'muncle1',
      fullName: 'Trần Văn Cậu',
      gender: 'male',
      side: 'maternal',
      roleLabel: 'Cậu',
      birthYear: 1968,
      notes: 'Anh trai của mẹ, doanh nhân',
      parentIds: ['mgf', 'mgm'],
      spouseIds: ['maunt1w'],
      generation: -1,
    },
    {
      id: 'maunt1w',
      fullName: 'Lý Thị Mợ',
      gender: 'female',
      side: 'maternal',
      roleLabel: 'Mợ',
      birthYear: 1970,
      parentIds: [],
      spouseIds: ['muncle1'],
      generation: -1,
    },
    {
      id: 'maunt1',
      fullName: 'Trần Thị Dì',
      gender: 'female',
      side: 'maternal',
      roleLabel: 'Dì',
      birthYear: 1975,
      notes: 'Em gái của mẹ, bác sĩ nhi khoa',
      parentIds: ['mgf', 'mgm'],
      spouseIds: ['muncle1h'],
      generation: -1,
    },
    {
      id: 'muncle1h',
      fullName: 'Đỗ Văn Dượng',
      gender: 'male',
      side: 'maternal',
      roleLabel: 'Dượng',
      birthYear: 1973,
      parentIds: [],
      spouseIds: ['maunt1'],
      generation: -1,
    },
    {
      id: 'muncle2',
      fullName: 'Trần Văn Cậu Út',
      gender: 'male',
      side: 'maternal',
      roleLabel: 'Cậu út',
      birthYear: 1980,
      notes: 'Em trai út của mẹ, lập trình viên',
      parentIds: ['mgf', 'mgm'],
      spouseIds: [],
      generation: -1,
    },

    // USER + SIBLINGS - Generation 0
    {
      id: 'user',
      fullName: 'Nguyễn Thị Tôi',
      gender: 'female',
      side: 'direct',
      roleLabel: 'Tôi',
      birthYear: 1998,
      notes: 'Người tạo cây gia phả này',
      parentIds: ['father', 'mother'],
      spouseIds: ['spouse'],
      generation: 0,
    },
    {
      id: 'spouse',
      fullName: 'Lê Văn Chồng',
      gender: 'male',
      side: 'direct',
      roleLabel: 'Chồng',
      birthYear: 1995,
      parentIds: [],
      spouseIds: ['user'],
      generation: 0,
    },
    {
      id: 'sibling1',
      fullName: 'Nguyễn Văn Anh',
      gender: 'male',
      side: 'direct',
      roleLabel: 'Anh trai',
      birthYear: 1995,
      parentIds: ['father', 'mother'],
      spouseIds: ['sibling1w'],
      generation: 0,
    },
    {
      id: 'sibling1w',
      fullName: 'Phan Thị Chị Dâu',
      gender: 'female',
      side: 'direct',
      roleLabel: 'Chị dâu',
      birthYear: 1996,
      parentIds: [],
      spouseIds: ['sibling1'],
      generation: 0,
    },
    {
      id: 'sibling2',
      fullName: 'Nguyễn Văn Em',
      gender: 'male',
      side: 'direct',
      roleLabel: 'Em trai',
      birthYear: 2002,
      parentIds: ['father', 'mother'],
      spouseIds: [],
      generation: 0,
    },

    // CHILDREN - Generation 1
    {
      id: 'child1',
      fullName: 'Lê Thị Con',
      gender: 'female',
      side: 'direct',
      roleLabel: 'Con gái',
      birthYear: 2022,
      parentIds: ['user', 'spouse'],
      spouseIds: [],
      generation: 1,
    },
    {
      id: 'nephew1',
      fullName: 'Nguyễn Văn Cháu',
      gender: 'male',
      side: 'direct',
      roleLabel: 'Cháu trai',
      birthYear: 2020,
      parentIds: ['sibling1', 'sibling1w'],
      spouseIds: [],
      generation: 1,
    },

    // COUSINS - Generation 0 (Children of uncles/aunts)
    {
      id: 'cousin_p1',
      fullName: 'Nguyễn Văn Anh Họ',
      gender: 'male',
      side: 'paternal',
      roleLabel: 'Anh họ',
      birthYear: 1990,
      parentIds: ['puncle1', 'paunt1w'],
      spouseIds: [],
      generation: 0,
    },
    {
      id: 'cousin_m1',
      fullName: 'Trần Thị Chị Họ',
      gender: 'female',
      side: 'maternal',
      roleLabel: 'Chị họ',
      birthYear: 1993,
      parentIds: ['muncle1', 'maunt1w'],
      spouseIds: [],
      generation: 0,
    },
  ],
};

// Helper functions
export function getMemberById(data: FamilyData, id: string): FamilyMember | undefined {
  return data.members.find(m => m.id === id);
}

export function getParents(data: FamilyData, member: FamilyMember): FamilyMember[] {
  return member.parentIds.map(id => getMemberById(data, id)).filter(Boolean) as FamilyMember[];
}

export function getSpouses(data: FamilyData, member: FamilyMember): FamilyMember[] {
  return member.spouseIds.map(id => getMemberById(data, id)).filter(Boolean) as FamilyMember[];
}

export function getChildren(data: FamilyData, member: FamilyMember): FamilyMember[] {
  return data.members.filter(m => m.parentIds.includes(member.id));
}

export function getSiblings(data: FamilyData, member: FamilyMember): FamilyMember[] {
  if (member.parentIds.length === 0) return [];
  return data.members.filter(m => 
    m.id !== member.id && 
    m.parentIds.some(pid => member.parentIds.includes(pid))
  );
}

export function getImmediateRelatives(data: FamilyData, member: FamilyMember): Set<string> {
  const relatives = new Set<string>();
  relatives.add(member.id);
  
  getParents(data, member).forEach(p => relatives.add(p.id));
  getSpouses(data, member).forEach(s => relatives.add(s.id));
  getChildren(data, member).forEach(c => relatives.add(c.id));
  getSiblings(data, member).forEach(s => relatives.add(s.id));
  
  return relatives;
}

export function getGenerationLabel(generation: number): string {
  const labels: Record<number, string> = {
    [-3]: 'Đời Cố',
    [-2]: 'Đời Ông Bà',
    [-1]: 'Đời Cha Mẹ',
    [0]: 'Đời Mình',
    [1]: 'Đời Con',
    [2]: 'Đời Cháu',
  };
  return labels[generation] || `Đời ${generation}`;
}

