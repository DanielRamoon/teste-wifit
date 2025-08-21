export interface Movie {
  id: string;
  title: string;
  price: number;
  image: string;
  description?: string;
  rating?: number;
}

export interface CartItem extends Movie {
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (movie: Movie) => void;
  removeFromCart: (movieId: string) => void;
  clearCart: () => void;
  totalPrice: () => number;
}
