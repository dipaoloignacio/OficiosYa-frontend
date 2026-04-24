export type ProductStatus = "draft" | "active" | "archived";

export interface ProductImage {
  id: string;
  url: string;
  alt: string | null;
  isPrimary: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  vendorId: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  status: ProductStatus;
  images: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductListParams {
  page?: number;
  limit?: number;
  categoryId?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface ProductListResponse {
  items: Product[];
  total: number;
  page: number;
  limit: number;
}

export interface CreateProductDto {
  categoryId: string;
  name: string;
  description: string;
  price: number;
  stock: number;
}

export interface UpdateProductDto {
  categoryId?: string;
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
}

export interface UpdateProductStatusDto {
  status: ProductStatus;
}
