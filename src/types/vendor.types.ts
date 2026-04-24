export type VendorStatus =
  | "draft"
  | "pending_review"
  | "approved"
  | "rejected";

export interface VendorDocument {
  id: string;
  type: string;
  url: string;
  uploadedAt: string;
}

export interface VendorMember {
  id: string;
  email: string;
  role: "owner" | "manager";
  invitedAt: string;
}

export interface VendorOnboarding {
  legalName: string;
  taxId: string;
  phone: string;
  website?: string;
  businessDescription: string;
}

export interface Vendor {
  id: string;
  userId: string;
  name: string;
  status: VendorStatus;
  onboarding: VendorOnboarding | null;
  documents: VendorDocument[];
  members: VendorMember[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateVendorDto {
  name: string;
}

export interface UpdateVendorDto {
  name?: string;
  onboarding?: VendorOnboarding;
}

export interface UploadVendorDocumentDto {
  type: string;
  url: string;
}

export interface AddVendorMemberDto {
  email: string;
  role: "manager";
}

export interface ApproveVendorDto {
  notes?: string;
}

export interface RejectVendorDto {
  reason: string;
}
