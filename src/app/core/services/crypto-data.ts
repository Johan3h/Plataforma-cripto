import { Injectable, signal } from '@angular/core';
import { interval } from 'rxjs';

export interface CryptoAsset {
  id: string;
  symbol: string;
  price: number;
}

@Injectable({
  providedIn: 'root'
})
export class CryptoDataService {
  // REQUERIMIENTO: WritableSignal para el estado base [cite: 8, 9]
  readonly rawPrices = signal<CryptoAsset[]>([
    { id: '1', symbol: 'BTC', price: 65000 },
    { id: '2', symbol: 'ETH', price: 3500 },
    { id: '3', symbol: 'SOL', price: 150 },
    { id: '4', symbol: 'ADA', price: 0.50 },
    { id: '5', symbol: 'DOT', price: 7.50 }
  ]);

  constructor() {
    // REQUERIMIENTO: Actualización cada 200ms [cite: 4, 14]
    interval(200).subscribe(() => {
      this.rawPrices.update(assets => 
        assets.map(asset => ({
          ...asset,
          price: asset.price * (1 + (Math.random() * 0.002 - 0.001))
        }))
      );
    });
  }
}
