export const TAG_KINDS = ['pet', 'kid', 'elderly', 'luggage', 'bike', 'keys', 'other'] as const;
export type TagKind = (typeof TAG_KINDS)[number];

export type TagStatus = 'inventory' | 'assigned' | 'active' | 'lost' | 'disabled';


export interface Me {
  id: string;
  email: string;
  name: string | null;
  role: 'user' | 'admin';
  plan: 'free' | 'premium';
  plan_expires_at: string | null;
  referral_code: string;
  has_billing?: boolean;
}

export interface Tag {
  id: string;
  code: string;
  kind: TagKind | null;
  label: string | null;
  status: TagStatus;
  medicalNotes: string | null;
  created_at: string;
  unread_count: number;
}

export interface FinderMessage {
  id: number;
  tag_id: string;
  body: string;
  finder_contact: string | null;
  read_at: string | null;
  created_at: string;
  code: string;
  label: string | null;
}

export interface PublicTag {
  kind: TagKind | null;
  label: string | null;
  isLost: boolean;
  medicalNotes: string | null;
  ownerFirstName: string | null;
}
