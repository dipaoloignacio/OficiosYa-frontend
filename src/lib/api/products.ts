import { apiClient } from "./client";
import type {
  CreateProductDto,
  Product,
  ProductListParams,
  ProductListResponse,
  ProductStatus,
  UpdateProductDto,
} from "../../types/product.types";

export const getProducts = async (params?: ProductListParams) => {
  const { data } = await apiClient.get<ProductListResponse>("/products", { params });
  return data;
};

export const getFeaturedProducts = async () => {
  const { data } = await apiClient.get<Product[]>("/products/featured");
  return data;
};

export const getProductById = async (id: string) => {
  const { data } = await apiClient.get<Product>(`/products/${id}`);
  return data;
};

export const createProduct = async (payload: CreateProductDto) => {
  const { data } = await apiClient.post<Product>("/products", payload);
  return data;
};

export const getMyProducts = async () => {
  const { data } = await apiClient.get<Product[]>("/products/my");
  return data;
};

export const updateProduct = async (id: string, payload: UpdateProductDto) => {
  const { data } = await apiClient.patch<Product>(`/products/${id}`, payload);
  return data;
};

export const deleteProduct = async (id: string) => {
  await apiClient.delete(`/products/${id}`);
};

export const updateProductStatus = async (id: string, status: ProductStatus) => {
  const { data } = await apiClient.patch<Product>(`/products/${id}/status`, { status });
  return data;
};

export const uploadProductImage = async (id: string, file: FormData) => {
  const { data } = await apiClient.post<Product>(`/products/${id}/images`, file);
  return data;
};

export const setPrimaryProductImage = async (id: string, imageId: string) => {
  const { data } = await apiClient.patch<Product>(`/products/${id}/images/${imageId}/primary`);
  return data;
};

export const deleteProductImage = async (id: string, imageId: string) => {
  const { data } = await apiClient.delete<Product>(`/products/${id}/images/${imageId}`);
  return data;
};
