export type OrderStatus = 'NEW' | 'ACCEPTED' | 'SCHEDULED' | 'DELIVERED' | 'CANCELLED' | 'PENDING';

export type ProductStatus = 'ACTIVE' | 'INACTIVE' | 'OUT_OF_STOCK';

export type PeriodFilter = 'TODAY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';

export type OrderFilter = 'PENDING_DELIVERIES' | 'ORDER_STATUS' | 'OUT_OF_STOCK' | 'CANCELLED';

export interface User {
  id: string;
  name: string;
  email?: string;
  phone: string;
  countryCode: string;
  role: 'VENDOR' | 'ADMIN';
  profileImage?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  status: ProductStatus;
  category: string;
  images: string[];
  sellerId: string;
  nutritionalFacts?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  orderId: string;
  customerName: string;
  customerId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  deliveryAddress: string;
  createdAt: string;
  updatedAt: string;
  scheduledDate?: string;
  deliveryBoyId?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  image?: string;
}

export interface Store {
  id: string;
  name: string;
  description: string;
  category: string;
  area: string;
  city: string;
  address: string;
  isOpen: boolean;
  workingHours: WorkingHours;
  images: string[];
  ownerId: string;
}

export interface WorkingHours {
  days: string[];
  startTime: string;
  endTime: string;
}

export interface DashboardStats {
  totalOrders: number;
  totalProfit: number;
  pendingOrders: number;
  pendingDeliveries: number;
  ordersChange: number;
  profitChange: number;
  pendingOrdersChange: number;
  pendingDeliveriesChange: number;
}

export interface Wallet {
  balance: number;
  totalEarnings: number;
  pendingWithdrawals: number;
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  type: 'CREDIT' | 'DEBIT';
  amount: number;
  description: string;
  date: string;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
}

export interface DeliveryBoy {
  id: string;
  name: string;
  phone: string;
  vehicleNumber?: string;
  isAvailable: boolean;
}


