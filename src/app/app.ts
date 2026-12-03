import { Component, signal, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private viewportScroller = inject(ViewportScroller);
  protected readonly title = signal('showcase-site');

  constructor() {
    this.viewportScroller.setOffset([0, 83]); // 83 cible la taille de l'en-tête pour que le défilement s'arrête juste en dessous de celui-ci
  }
}
