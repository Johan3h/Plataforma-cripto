import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-crypto-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <h4>{{ asset?.symbol }}</h4>
      <p>Precio: {{ asset?.price | number:'1.2-2' }}</p>
    </div>
  `,
  styles: [`
    .card { border: 1px solid #444; padding: 15px; border-radius: 8px; background: #222; color: white; margin: 5px; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CryptoCardComponent {
  @Input() asset: any; 
}