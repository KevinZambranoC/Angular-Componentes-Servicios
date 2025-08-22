import { Injectable } from '@angular/core';
import { Products1 } from '../models/product.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StoreService {

  private myShoppingCart: Products1[] = [];
  private myCart = new BehaviorSubject<Products1[]>([]);
  myCart$ = this.myCart.asObservable();

  addProduct(product: Products1) {
    this.myShoppingCart.push(product);
    this.myCart.next(this.myShoppingCart);
  } 

  getShoppingCart() {
    return this.myShoppingCart;
  }

  getTotal() {
    return this.myShoppingCart.reduce((sum, item) => sum + (item.price ?? 0), 0);
  }

}
