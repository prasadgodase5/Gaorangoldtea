import { Component, Input } from '@angular/core';
import { TeaPack } from '../../../core/models/product.model';

@Component({
  selector: 'app-pack-card',
  standalone: true,
  templateUrl: './pack-card.component.html',
  styleUrl: './pack-card.component.scss',
})
export class PackCardComponent {
  @Input({ required: true }) pack!: TeaPack;

  /** ₹ per gram, e.g. '0.44' — matches the pack's unit price. */
  get pricePerGram(): string | null {
    if (this.pack.price === null) return null;
    return (this.pack.price / this.pack.grams).toFixed(2);
  }
}
