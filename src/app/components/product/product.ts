import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Products1 } from '../../models/product.model';
import { Img } from '../img/img';
import { ReversePipe } from '../../pipes/reverse-pipe';
import { Highlight } from '../../directives/highlight';


@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, Img, ReversePipe, Highlight],
  templateUrl: './product.html',
  styleUrl: './product.scss'
})
export class Product {

  @Input() product: Products1 = {
    id: '',
    title: '',
    price: 0,
    image: '',
    description: '',
    category: ''
  }
  @Output() addedProduct = new EventEmitter<Products1>();

  onAddToCart() {
    this.addedProduct.emit(this.product);
  }

}
