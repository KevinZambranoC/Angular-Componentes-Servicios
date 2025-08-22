import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Img } from './components/img/img';
import { Product } from './components/product/product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Products } from './components/products/products';
import { Nav } from './components/nav/nav';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Img, FormsModule, Product, CommonModule, Products, Nav],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  imgParent = '';
  showImg = true;
  
  onLoaded(img: string) {
    console.log('log padre',img);
  }

  toggleImg() {
    this.showImg = !this.showImg;
  }
}
