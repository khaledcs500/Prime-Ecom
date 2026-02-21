export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  category: string;
  stock: number;
  description?: string;
}

export type CartItem = Product & {
  quantity: number;
}

export type Category = {
  id: string;
  name: string;
  image: string;
  slug: string;
}

export type WishlistItem = {
  id: string;
  productId: string;
}

export type ViewState = 'grid' | 'list';
