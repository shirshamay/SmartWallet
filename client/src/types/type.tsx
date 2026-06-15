import React from "react";
export interface SideBarElement {
  label: string;
  icon: React.ReactNode;
  path: string;
}
export interface StatCardProps {
  trend?: string;
  variant: string;
  title: string;
  amount: number;
  icon: React.ReactNode;
}
export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: "income" | "expense";
}
export interface resultData {
  // what is inside result object i created in calcMonth
  month?: string;
  income: number;
  expense: number;
}
export interface result {
  [key: string]: resultData; // tell its object and containes the resultData properties.
}
export interface MonthlyData {
  month: string;
  income: number;
  expense: number;
}

export interface AnalyticsProps {
  incomes: number;
  expenses: number;
  monthlyData: MonthlyData[];
}

export interface LastTransactionsProps {
  lastTrans: Transaction[];
}
export interface walletContextType {
  transaction: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
}
export interface walletProviderProps {
  children: React.ReactNode, // REACTNODE = every thing that REACT knows how to render
}
export interface CoinData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  sparkline_in_7d?: {
    price: number[];
  };
}
export interface MiniSparklineProps {
  coin: CoinData;
  isPositive: boolean;
}