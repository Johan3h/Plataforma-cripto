import { Component, signal, computed, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CryptoDataService, CryptoAsset } from '../../services/crypto'; // Cambiado a 'crypto'
import { CryptoCardComponent } from '../crypto-card/crypto-card';
import { HighlightChangeDirective } from '../../shared/directives/highlight-change';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CryptoCardComponent, HighlightChangeDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent implements OnInit {
  private cryptoService = inject(CryptoDataService);
  
  // Accedemos al signal que ahora está correctamente tipado en el servicio
  readonly rawPrices = this.cryptoService.rawPrices;
  // Agregamos el tipo (asset: CryptoAsset) para que el compilador no marque error
  readonly filteredAssets = computed(() => {
    return this.rawPrices().filter((asset: CryptoAsset) => asset.price > 0);
  });

  ngOnInit() {
    if (typeof Worker !== 'undefined') {
      const worker = new Worker(new URL('../../app.worker', import.meta.url));
      
      worker.onmessage = ({ data }) => {
        console.log('Estadísticas desde el Worker:', data);
      };

      // Agregamos el tipo (p: CryptoAsset) aquí también
      worker.postMessage(this.rawPrices().map((p: CryptoAsset) => p.price));
    }
  }
}