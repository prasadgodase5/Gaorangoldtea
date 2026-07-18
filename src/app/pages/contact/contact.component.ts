import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { ProductService } from '../../core/services/product.service';
import { ProductInfo } from '../../core/models/product.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private fb = inject(FormBuilder);

  info: ProductInfo = inject(ProductService).getInfo();
  submitted = signal(false);
  sending = signal(false);
  error = signal(false);
  errorMsg = signal(
    'Sorry, the message could not be sent just now. Please try again, or reach us on WhatsApp / email below.'
  );

  /** FormSubmit.co delivers each submission to this inbox (no backend needed). */
  private readonly formEndpoint =
    'https://formsubmit.co/ajax/' + inject(ProductService).getInfo().company.email;

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['General enquiry', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  get details() {
    const c = this.info.company;
    return [
      { icon: '📍', label: 'Address', value: c.address },
      { icon: '📞', label: 'Customer care', value: c.phone, href: 'tel:' + c.phone.replace(/\s/g, '') },
      { icon: '✉️', label: 'Email', value: c.email, href: 'mailto:' + c.email },
      { icon: '🕘', label: 'Hours', value: 'Mon–Sat · 9:00 am – 6:00 pm IST' },
      { icon: '📋', label: 'FSSAI Lic. No.', value: c.fssai },
    ];
  }

  readonly subjects = ['General enquiry', 'Wholesale & bulk', 'Product quality', 'Feedback'];

  invalid(control: string): boolean {
    const c = this.form.get(control);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  /** Pre-filled WhatsApp deep link built from the current form values. */
  get whatsAppLink(): string {
    const v = this.form.getRawValue();
    const num = this.info.company.phone.replace(/\D/g, ''); // e.g. 919103435599
    const lines = [
      'Hello Gaoran Gold,',
      '',
      `Name: ${v.name || '-'}`,
      `Email: ${v.email || '-'}`,
      `Subject: ${v.subject || '-'}`,
      '',
      v.message || '',
    ];
    return `https://wa.me/${num}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  /** Send the message to the business inbox via FormSubmit (real email). */
  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending.set(true);
    this.error.set(false);
    const v = this.form.getRawValue();
    try {
      const res = await fetch(this.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: v.name,
          email: v.email,
          subject: v.subject,
          message: v.message,
          _subject: `New enquiry (${v.subject}) — Gaoran Gold website`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({} as any));
      if (res.ok && (data.success === true || data.success === 'true')) {
        this.submitted.set(true);
        this.form.reset({ subject: 'General enquiry' });
      } else if (typeof data?.message === 'string' && /activat/i.test(data.message)) {
        this.errorMsg.set(
          'Our contact form is being set up (one-time email activation). Meanwhile, please message us on WhatsApp below — we will reply right away.'
        );
        this.error.set(true);
      } else {
        this.errorMsg.set(
          'Sorry, the message could not be sent just now. Please try again, or reach us on WhatsApp / email below.'
        );
        this.error.set(true);
      }
    } catch {
      this.errorMsg.set(
        'Sorry, the message could not be sent just now. Please try again, or reach us on WhatsApp / email below.'
      );
      this.error.set(true);
    } finally {
      this.sending.set(false);
    }
  }

  reset(): void {
    this.submitted.set(false);
    this.error.set(false);
  }
}
