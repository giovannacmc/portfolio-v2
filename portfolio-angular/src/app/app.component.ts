import { Component, ViewEncapsulation, afterNextRender } from '@angular/core';
import { initPortfolio } from './motion';
import { initScene } from './scene';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent {
  constructor() {
    // roda só no navegador, depois que o HTML da página já está na tela
    afterNextRender(() => {
      initScene();
      initPortfolio();
    });
  }
}
