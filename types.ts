
export enum Category {
  WOMEN = 'Women',
  MEN = 'Men',
  ACCESSORIES = 'Accessories',
  SHOES = 'Shoes'
}

export enum UserRole {
  ADMIN = 'ADMIN',
  VENDOR = 'VENDOR',
  CUSTOMER = 'CUSTOMER'
}

export enum UserStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum ProductStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum OrderStatus {
  NEW = 'NEW',
  SENT_TO_SUPPLIER = 'SENT_TO_SUPPLIER',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED'
}

export interface ApiConfig {
  stripeKey: string;
  paypalId: string;
  cjDropshippingKey: string;
  n8nWebhookUrl: string;
  isLive: boolean;
  isAutomationEnabled: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  password?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  vendorPrice?: number;
  commission?: number;
  description: string;
  images: string[];
  sizes: string[];
  colors: string[];
  rating: number;
  isNew?: boolean;
  isSale?: boolean;
  vendorName?: string;
  vendorId?: string;
  isImported?: boolean;
  status: ProductStatus;
}

export interface CartItem extends Product {
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  trackingNumber?: string;
  supplierNotified: boolean;
  paymentId?: string;
}

export type AppView = 'store' | 'marketplace' | 'dashboard' | 'admin' | 'vendor-upload' | 'account-settings';
