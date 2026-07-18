import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LogoComponent } from '../logo/logo.component';
import { ProductService } from '../../../core/services/product.service';
import { ProductInfo } from '../../../core/models/product.model';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LogoComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  info: ProductInfo = inject(ProductService).getInfo();
  readonly year = 2026;

  readonly explore = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Our Tea', path: '/products' },
    { label: 'Contact', path: '/contact' },
  ];
}
