import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighlightChange]',
  standalone: true
})
export class HighlightChangeDirective implements OnChanges {
  @Input() appHighlightChange!: number; // Recibe el precio actual

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges) {
    const prev = changes['appHighlightChange'].previousValue;
    const curr = changes['appHighlightChange'].currentValue;

    if (prev !== undefined) {
      // REQUERIMIENTO: Animación flash verde/rojo según el cambio de precio
      const color = curr > prev ? '#2ecc71' : '#e74c3c';
      this.applyFlash(color);
    }
  }

  private applyFlash(color: string) {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 0.3s');
    
    setTimeout(() => {
      this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'transparent');
    }, 400);
  }
}

