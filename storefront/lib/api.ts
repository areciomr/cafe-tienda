const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:9000';

export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  options: Option[];
  variants: Variant[];
  modifiers: Modifier[];
}

export interface Option {
  id: string;
  title: string;
  values: OptionValue[];
}

export interface OptionValue {
  id: string;
  value: string;
}

export interface Variant {
  id: string;
  title: string;
  sku: string;
  price: number;
  options: Record<string, string>;
}

export interface Modifier {
  id: string;
  title: string;
  price: number;
}

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${BACKEND_URL}/api/products`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function fetchProduct(id: string): Promise<Product> {
  const res = await fetch(`${BACKEND_URL}/api/products/${id}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
}
