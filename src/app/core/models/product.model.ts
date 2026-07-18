/** A single pack size of Gaoran Gold Premium CTC Tea. */
export interface TeaPack {
  id: string;
  size: string; // e.g. '250 g'
  grams: number;
  /** MRP in ₹. `null` until pricing is confirmed. */
  price: number | null;
  /** Optional ribbon, e.g. 'Most popular' or 'Best value'. */
  badge?: string;
}

/** The one product this brand sells, in the details shown on the pack. */
export interface ProductInfo {
  brandDeva: string; // गावरान गोल्ड
  brandEn: string; // Gaoran Gold
  taglineDeva: string; // शेतातून थेट कपात
  taglineEn: string;
  type: string; // Premium CTC Tea
  region: string; // Darjeeling
  aboutEn: string;
  ingredients: string;
  origin: string;
  shelfLife: string;
  descriptors: string[]; // Pure • Fresh • Natural
  notes: string[];
  storage: string[];
  company: CompanyInfo;
}

/** Manufacturer / marketer details as printed on the pack. */
export interface CompanyInfo {
  name: string; // Gaoran Gold Tea
  address: string;
  phone: string; // Customer care
  email: string;
  fssai: string; // FSSAI licence number
}
