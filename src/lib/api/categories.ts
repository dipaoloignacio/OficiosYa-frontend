import { apiClient } from "./client";

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
}

export interface CategoryTreeNode extends Category {
  children: CategoryTreeNode[];
}

export interface CreateCategoryDto {
  name: string;
  parentId?: string;
}

export interface UpdateCategoryDto {
  name?: string;
  parentId?: string | null;
}

export const getCategories = async () => {
  const { data } = await apiClient.get<Category[]>("/categories");
  return data;
};

export const getCategoriesTree = async () => {
  const { data } = await apiClient.get<CategoryTreeNode[]>("/categories/tree");
  return data;
};

export const getCategoryById = async (id: string) => {
  const { data } = await apiClient.get<Category>(`/categories/${id}`);
  return data;
};

export const createCategory = async (payload: CreateCategoryDto) => {
  const { data } = await apiClient.post<Category>("/categories", payload);
  return data;
};

export const updateCategory = async (id: string, payload: UpdateCategoryDto) => {
  const { data } = await apiClient.patch<Category>(`/categories/${id}`, payload);
  return data;
};

export const deleteCategory = async (id: string) => {
  await apiClient.delete(`/categories/${id}`);
};
