import { get } from './apiRequest';
import { Product, ProductsResponse, ProductFilters } from '../types/product';

export async function getProducts(filters: ProductFilters = {}): Promise<ProductsResponse> {
  const url = filters.q ? '/api/products/search' : '/api/products';

  return get<ProductsResponse>(url, { params: filters });
}

export async function getProductById(id: string): Promise<Product> {
  return get<Product>(`/api/products/${id}`);
}

export async function getCategories(): Promise<string[]> {
  return get<string[]>('/api/products/categories');
}

export async function getBrands(): Promise<string[]> {
  return get<string[]>('/api/products/brands');
}
