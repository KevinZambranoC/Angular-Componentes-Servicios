import { Component, OnInit, inject } from '@angular/core';
import { StoreService } from '../../services/store';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [],
  templateUrl: './nav.html',
  styleUrl: './nav.scss'
})
export class Nav implements OnInit {

  activeMenu = false;
  counter = 0;

  // En vez de usar constructor, usa inject()
  private storeService = inject(StoreService);

  ngOnInit(): void {
    this.storeService.myCart$.subscribe(products => {
      this.counter = products.length;
    });
  }

  toggleMenu() {
    this.activeMenu = !this.activeMenu;
  }
}
