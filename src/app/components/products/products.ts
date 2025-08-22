import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Products1 } from '../../models/product.model';
import { Product } from '../product/product';
import { StoreService } from '../../services/store';
import { ProductsService } from '../../services/products';
import { TimeAgoPipe } from '../../pipes/time-ago-pipe';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, Product, TimeAgoPipe],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products implements OnInit {

  myShoppingCart: Products1[] = [];
  total = 0;
  products: Products1[] = [];
  today = new Date();
  date = new Date(2025, 8, 21);

  private productsService = inject(ProductsService);
  private storeService = inject(StoreService);

  ngOnInit(): void {
    this.myShoppingCart = this.storeService.getShoppingCart();

    this.productsService.getAllProducts().subscribe(data => {
      this.products = data;
    });
  }

  onAddToShoppingCart(product: Products1) {
    this.storeService.addProduct(product);
    this.total = this.storeService.getTotal();
  }
}
