type TProduct = {
  id: string;
  slug: string;
  title: string;
  description: string;
  meta_title?: string | null;
  meta_description?: string | null;
  price: number;
  image1: string;
};

export type CartItem = {
  product: TProduct;
  count: number;
};

export type Prod = TProduct[];
