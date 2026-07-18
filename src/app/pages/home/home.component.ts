import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { ProductInfo, TeaPack } from '../../core/models/product.model';
import { PackCardComponent } from '../../shared/components/pack-card/pack-card.component';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, PackCardComponent, LogoComponent, RevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private productService = inject(ProductService);

  info: ProductInfo = this.productService.getInfo();
  packs: TeaPack[] = this.productService.getPacks();

  readonly features = [
    {
      icon: '🌱',
      title: 'Native & selected gardens',
      text: 'Sourced from hand-picked Darjeeling tea gardens for a genuinely authentic leaf.',
    },
    {
      icon: '⚙️',
      title: 'Expert CTC processing',
      text: 'Crush, Tear, Curl processing that unlocks strength, body and a quick, rich brew.',
    },
    {
      icon: '🎨',
      title: 'Rich colour & aroma',
      text: 'A deep, golden-red liquor with the refreshing aroma of true premium tea.',
    },
    {
      icon: '✅',
      title: 'Pure · Fresh · Natural',
      text: '100% CTC tea — no colours, no fillers. Sealed fresh, 100% vegetarian.',
    },
  ];

  readonly steps = [
    { n: '01', title: 'Boil the water', text: 'Bring fresh water to a rolling boil for a full-bodied CTC cup.' },
    { n: '02', title: 'Add the tea', text: 'One teaspoon of Gaoran Gold per cup — add milk & sugar to taste.' },
    { n: '03', title: 'Brew 3–4 minutes', text: 'Let it steep until the liquor turns a deep golden-red.' },
    { n: '04', title: 'Strain & enjoy', text: 'Pour into a warm cup and savour the aroma of Darjeeling.' },
  ];

  readonly testimonials = [
    {
      quote:
        'Strong, rich colour and a proper aroma — this is the chai my family now drinks every single morning.',
      name: 'Anjali Kulkarni',
      role: 'Pune',
    },
    {
      quote:
        'You can tell it is real Darjeeling CTC. The 1 kg pack lasts us a month and stays fresh throughout.',
      name: 'Sandeep Patil',
      role: 'Nashik',
    },
    {
      quote:
        'Perfect balance of strength and taste. शेतातून थेट कपात — exactly what the pack promises.',
      name: 'Meera Joshi',
      role: 'Mumbai',
    },
  ];

  readonly stats = [
    { value: '100%', label: 'CTC tea' },
    { value: '4', label: 'Pack sizes' },
    { value: '12 mo', label: 'Stays fresh' },
    { value: '🌿', label: 'From Darjeeling' },
  ];
}
