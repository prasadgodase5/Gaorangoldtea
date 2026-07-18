import { Component, inject } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { ProductInfo, TeaPack } from '../../core/models/product.model';
import { PackCardComponent } from '../../shared/components/pack-card/pack-card.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [PackCardComponent, RevealDirective],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  private productService = inject(ProductService);

  info: ProductInfo = this.productService.getInfo();
  packs: TeaPack[] = this.productService.getPacks();

  get specs(): { label: string; value: string }[] {
    return [
      { label: 'Product', value: `${this.info.brandEn} ${this.info.type}` },
      { label: 'Variety', value: `${this.info.region} CTC Tea` },
      { label: 'Ingredients', value: this.info.ingredients },
      { label: 'Available in', value: this.packs.map((p) => p.size).join(' · ') },
      { label: 'Shelf life', value: this.info.shelfLife },
      { label: 'Country of origin', value: this.info.origin },
      { label: 'Dietary', value: '100% Vegetarian' },
    ];
  }
}
