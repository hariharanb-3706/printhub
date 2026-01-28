
export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Stationery' | 'Prints' | 'Essentials';
  imageUrl: string;
  shopName: string;
  description: string;
  specifications: {
    label: string;
    value: string;
  }[];
}

export interface CartItem extends Product {
  quantity: number;
}
