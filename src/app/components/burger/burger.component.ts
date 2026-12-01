import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageService } from '../../features/PageService';


@Component({
  imports: [RouterLink],
  selector: 'burger-component',
  styleUrl: './burger.component.scss',
  templateUrl: './burger.component.html',
})
export class BurgerComponent {
  
  private isOpen = false;
  protected readonly pageService = inject(PageService);

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }

  closeMenu() {
    this.isOpen = false;
  }

  get menuIsOpen() : boolean {
    return this.isOpen;
  }
}
