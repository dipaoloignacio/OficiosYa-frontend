import { apiClient } from "./client";
import type {
  AddVendorMemberDto,
  ApproveVendorDto,
  CreateVendorDto,
  RejectVendorDto,
  UpdateVendorDto,
  UploadVendorDocumentDto,
  Vendor,
} from "../../types/vendor.types";

export const createVendor = async (payload: CreateVendorDto) => {
  const { data } = await apiClient.post<Vendor>("/vendors", payload);
  return data;
};

export const getMyVendor = async () => {
  const { data } = await apiClient.get<Vendor>("/vendors/me");
  return data;
};

export const updateVendor = async (id: string, payload: UpdateVendorDto) => {
  const { data } = await apiClient.patch<Vendor>(`/vendors/${id}`, payload);
  return data;
};

export const uploadVendorDocument = async (id: string, payload: UploadVendorDocumentDto) => {
  const { data } = await apiClient.post<Vendor>(`/vendors/${id}/documents`, payload);
  return data;
};

export const addVendorMember = async (id: string, payload: AddVendorMemberDto) => {
  const { data } = await apiClient.post<Vendor>(`/vendors/${id}/members`, payload);
  return data;
};

export const submitVendorOnboarding = async (id: string) => {
  const { data } = await apiClient.patch<Vendor>(`/vendors/${id}/submit-onboarding`);
  return data;
};

export const approveVendor = async (id: string, payload: ApproveVendorDto) => {
  const { data } = await apiClient.patch<Vendor>(`/vendors/${id}/approve`, payload);
  return data;
};

export const rejectVendor = async (id: string, payload: RejectVendorDto) => {
  const { data } = await apiClient.patch<Vendor>(`/vendors/${id}/reject`, payload);
  return data;
};
