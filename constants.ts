import { InventoryItem, Invoice, Patient, FinancialMetric } from './types';

export const MOCK_PATIENTS: Patient[] = [
  { id: 'P001', name: 'Sarah Connor', age: 34, gender: 'Female', lastVisit: '2023-10-25', diagnosis: 'Acute Bronchitis', status: 'Outpatient' },
  { id: 'P002', name: 'John Doe', age: 45, gender: 'Male', lastVisit: '2023-10-26', diagnosis: 'Hypertension', status: 'Admitted' },
  { id: 'P003', name: 'Emily Blunt', age: 29, gender: 'Female', lastVisit: '2023-10-24', diagnosis: 'Migraine', status: 'Discharged' },
  { id: 'P004', name: 'Michael Smith', age: 52, gender: 'Male', lastVisit: '2023-10-27', diagnosis: 'Type 2 Diabetes', status: 'Outpatient' },
  { id: 'P005', name: 'Robert DeNiro', age: 70, gender: 'Male', lastVisit: '2023-10-26', diagnosis: 'Post-Op Recovery', status: 'Admitted' },
];

export const MOCK_INVENTORY: InventoryItem[] = [
  { id: 'INV001', name: 'Amoxicillin 500mg', category: 'Medicine', stock: 120, unit: 'Tablets', price: 0.5, expiryDate: '2024-05-15', usageRate: 15 },
  { id: 'INV002', name: 'Paracetamol 500mg', category: 'Medicine', stock: 500, unit: 'Tablets', price: 0.1, expiryDate: '2025-01-20', usageRate: 50 },
  { id: 'INV003', name: 'Surgical Masks', category: 'Consumable', stock: 50, unit: 'Box', price: 5.0, expiryDate: '2026-12-01', usageRate: 2 },
  { id: 'INV004', name: 'Insulin Glargine', category: 'Medicine', stock: 15, unit: 'Vials', price: 25.0, expiryDate: '2023-11-15', usageRate: 1.5 },
  { id: 'INV005', name: 'Sterile Syringes', category: 'Consumable', stock: 800, unit: 'Units', price: 0.2, expiryDate: '2025-06-30', usageRate: 40 },
  { id: 'INV006', name: 'Atorvastatin 20mg', category: 'Medicine', stock: 200, unit: 'Tablets', price: 1.2, expiryDate: '2024-08-10', usageRate: 12 },
];

export const MOCK_INVOICES: Invoice[] = [
  { id: 'INV-2023-001', patientId: 'P001', patientName: 'Sarah Connor', date: '2023-10-25', amount: 150.00, status: 'Paid', items: ['Consultation', 'Lab Test'] },
  { id: 'INV-2023-002', patientId: 'P002', patientName: 'John Doe', date: '2023-10-26', amount: 1250.00, status: 'Insurance Claim', items: ['Room Charge', 'Medication', 'Consultation'] },
  { id: 'INV-2023-003', patientId: 'P004', patientName: 'Michael Smith', date: '2023-10-27', amount: 45.00, status: 'Pending', items: ['Consultation'] },
  { id: 'INV-2023-004', patientId: 'P005', patientName: 'Robert DeNiro', date: '2023-10-20', amount: 3500.00, status: 'Insurance Claim', items: ['Surgery', 'Room Charge'] },
];

export const MOCK_FINANCIALS: FinancialMetric[] = [
  { month: 'Jun', revenue: 45000, expenses: 32000, profit: 13000 },
  { month: 'Jul', revenue: 48000, expenses: 34000, profit: 14000 },
  { month: 'Aug', revenue: 52000, expenses: 36000, profit: 16000 },
  { month: 'Sep', revenue: 49000, expenses: 33000, profit: 16000 },
  { month: 'Oct', revenue: 58000, expenses: 38000, profit: 20000 },
];
