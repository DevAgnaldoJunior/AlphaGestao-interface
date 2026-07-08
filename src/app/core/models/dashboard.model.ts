export interface DashboardFilters {

  invoice_id: number | null;

  card: string | null;

  category: string | null;

  start_date: string | null;

  end_date: string | null;

}


export interface LargestPurchase {

  transaction_id: number;

  description: string;

  amount: number;

  category: string;

  date: string | null;

}


export interface DashboardOverview {

  total_spent: number;

  net_spent: number;

  total_purchases: number;

  average_ticket: number;

  largest_purchase: LargestPurchase | null;

}


export interface CategoryDistribution {

  category: string;

  total_amount: number;

  percentage: number;

  total_transactions: number;

}


export interface CardDistribution {

  card: string;

  total_amount: number;

  percentage: number;

  total_transactions: number;

}


export interface MerchantRanking {

  merchant: string;

  total_transactions: number;

  total_amount: number;

  average_ticket: number;

}


export interface SmallPurchases {

  threshold: number;

  total_transactions: number;

  total_amount: number;

  percentage_of_spending: number;

  percentage_of_transactions: number;

}


export interface Refunds {

  total_transactions: number;

  total_amount: number;

}


export interface Financing {

  total_transactions: number;

  total_amount: number;

}


export interface PurchasesWithoutCard {

  total_transactions: number;

  total_amount: number;

  percentage_of_spending: number;

}


export interface DashboardBehavior {

  small_purchases: SmallPurchases;

  refunds: Refunds;

  financing: Financing;

  purchases_without_card: PurchasesWithoutCard;

}


export type InsightSeverity =
  | 'informacao'
  | 'atencao';


export interface DashboardInsight {

  type: string;

  severity: InsightSeverity;

  title: string;

  message: string;

  metric_value: number | null;

}


export interface DashboardResponse {

  filters: DashboardFilters;

  overview: DashboardOverview;

  category_distribution: CategoryDistribution[];

  card_distribution: CardDistribution[];

  merchant_ranking: MerchantRanking[];

  behavior: DashboardBehavior;

  featured_insights: DashboardInsight[];

  additional_insights: DashboardInsight[];

}