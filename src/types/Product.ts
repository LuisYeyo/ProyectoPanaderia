export type ProductCategory = "pan" | "pastel" | "galletas" | "bebida";

export interface Product {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number;
  categoria: ProductCategory;
  created_at?: string;
}

export interface ProductFormData {
  nombre: string;
  descripcion: string;
  precio: string;
  categoria: ProductCategory;
}