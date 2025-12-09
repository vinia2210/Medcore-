export enum Role {
  DOCTOR = 'Doctor',
  ADMIN = 'Admin',
  FINANCE = 'Finance Manager'
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  lastVisit: string;
  diagnosis: string;
  status: 'Admitted' | 'Discharged' | 'Outpatient';
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Medicine' | 'Equipment' | 'Consumable';
  stock: number;
  unit: string;
  price: number;
  expiryDate: string;
  usageRate: number; // Avg units per day
}

export interface Invoice {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Insurance Claim';
  items: string[];
}

export interface ForecastResult {
  itemName: string;
  currentStock: number;
  predictedUsage: number;
  recommendedOrder: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  reasoning: string;
}

export interface FinancialMetric {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}
