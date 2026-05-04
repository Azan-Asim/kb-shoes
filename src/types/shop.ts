export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  discountPrice?: number;
  sizes: string[];
  colors: string[];
  images: string[];
  description: string;
  stock: number;
  featured?: boolean;
  trending?: boolean;
  rating: number;
  reviewsCount: number;
  createdAt: string;
};

export type Category = {
  name: string;
  slug: string;
  description: string;
  productCount: number;
  image: string;
};

export type Review = {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
};

export type Testimonial = Review;

export type InstagramShot = {
  id: string;
  image: string;
  title: string;
};

export type CartItem = {
  lineId: string;
  product: Product;
  quantity: number;
  size: string;
  color: string;
};

export type WishlistEntry = Product;

export type Order = {
  orderId: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  products: string;
  quantity: number;
  totalAmount: number;
  paymentMethod: string;
  orderStatus: string;
  createdAt: string;
};

export type Customer = {
  customerId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  joinedAt: string;
};