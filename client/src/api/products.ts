import { api } from './client';
import type {
  Product,
  Paginated,
  ProductInput,
  productQuery,
} from '../types/product';

export async function fetchProducts(
  query: productQuery = {},
): Promise<Paginated<Product>> {
  const res = await api.get<Paginated<Product>>('/products', { params: query });
  return res.data;
}

export async function fetchProduct(id: string): Promise<Product> {
  const res = await api.get<Product>(`/products/${id}`);
  return res.data;
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const res = await api.post<Product>('/products', input);
  return res.data;
}

export async function updateProduct(
  id: string,
  input: Partial<ProductInput>,
): Promise<Product> {
  const res = await api.patch<Product>(`/products/${id}`, input);
  return res.data;
}

export async function deleteProduct(id: string): Promise<void> {
  await api.delete(`/products/${id}`);
}
