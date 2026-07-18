import { Injectable } from '@angular/core';
import { ProductInfo, TeaPack } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  /** Brand & product copy, taken from the Gaoran Gold pack. */
  private readonly info: ProductInfo = {
    brandDeva: 'गावरान गोल्ड',
    brandEn: 'Gaoran Gold',
    taglineDeva: 'शेतातून थेट कपात',
    taglineEn: 'From the farm, straight to your cup',
    type: 'Premium CTC Tea',
    region: 'Darjeeling',
    aboutEn:
      'Experience the authentic taste of Darjeeling with Gaoran Gold Darjeeling CTC Tea. ' +
      'Sourced from selected tea gardens and expertly processed, it delivers a perfect ' +
      'balance of strength, rich colour, and refreshing aroma. Every cup reflects our ' +
      'commitment to quality, freshness, and the true essence of premium tea.',
    ingredients: '100% CTC Tea',
    origin: 'India',
    shelfLife: '12 months from packaging',
    descriptors: ['Pure', 'Fresh', 'Natural'],
    notes: ['Strong & malty', 'Rich colour', 'Refreshing aroma'],
    storage: [
      'Store in an airtight container',
      'Keep in a cool and dry place',
      'Avoid direct sunlight and moisture',
      'Use a dry spoon',
    ],
    company: {
      name: 'Gaoran Gold Tea',
      address: 'At/Gulsadi, Tal. Karmala, Dist. Solapur, Maharashtra, India',
      phone: '+91 91034 35599',
      email: 'gaorangold.customercare@gmail.com',
      fssai: '21526088004975',
    },
  };

  /** Pack sizes and confirmed MRP (₹, incl. all taxes). */
  private readonly packs: TeaPack[] = [
    { id: 'pack-100', size: '100 g', grams: 100, price: 50 },
    { id: 'pack-250', size: '250 g', grams: 250, price: 110, badge: 'Most popular' },
    { id: 'pack-500', size: '500 g', grams: 500, price: 210 },
    { id: 'pack-1000', size: '1 kg', grams: 1000, price: 410, badge: 'Best value' },
  ];

  getInfo(): ProductInfo {
    return this.info;
  }

  getPacks(): TeaPack[] {
    return this.packs;
  }
}
