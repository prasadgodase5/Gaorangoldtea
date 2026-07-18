import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { ProductInfo } from '../../core/models/product.model';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, LogoComponent, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  info: ProductInfo = inject(ProductService).getInfo();

  readonly values = [
    { icon: '🌿', title: 'Authentic Darjeeling', text: 'Leaf from selected Darjeeling tea gardens — the real thing, in every pack.' },
    { icon: '💎', title: 'Quality first', text: '100% CTC tea, expertly processed for consistent strength and colour.' },
    { icon: '🌸', title: 'Freshness sealed', text: 'Packed to lock in aroma, with a 12-month shelf life you can trust.' },
    { icon: '🌱', title: 'Pure & natural', text: 'No added colours or fillers. 100% vegetarian, just as nature intended.' },
  ];

  readonly process = [
    { n: '01', title: 'Plucked at the garden', text: 'Fresh leaf is gathered from selected Darjeeling tea gardens.' },
    { n: '02', title: 'CTC processing', text: 'Crush, Tear & Curl processing develops strength, body and quick brewing.' },
    { n: '03', title: 'Graded & tasted', text: 'Each lot is checked for colour, strength and aroma before it passes.' },
    { n: '04', title: 'Sealed fresh', text: 'Packed straight into Gaoran Gold cartons — शेतातून थेट कपात.' },
  ];
}
