import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Products1 } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private http = inject(HttpClient);

  getAllProducts() {
    return this.http.get<Products1[]>('https://fakestoreapi.com/products');
  }
}