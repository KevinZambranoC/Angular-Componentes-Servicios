import { Component, OnInit, OnChanges, AfterViewInit, OnDestroy, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-img',
  standalone: true,
  imports: [],
  templateUrl: './img.html',
  styleUrl: './img.scss'
})
export class Img implements OnInit, OnChanges, AfterViewInit, OnDestroy {

  // Mantén el nombre del input como 'img' (sin alias)
  @Input() set img(newImg: string) {
    this._img = newImg;
    console.log('changeImg', 'imgValue =>', this._img);
  }
  get img(): string {
    return this._img;
  }
  private _img = '';

  @Input() alt = '';
  @Output() loaded = new EventEmitter<string>();

  imageDefault = '/default.jpg';
  // counter = 0;
  // counterFn?: number;

  constructor() {
    console.log('constructor', 'imgValue =>', this.img);
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('ngOnChanges', 'imgValue =>', this.img);
    console.log('ngOnChanges', 'changes =>', changes);
  }

  ngOnInit(): void {
    console.log('ngOnInit', 'imgValue =>', this.img);
    // this.counterFn = window.setInterval(() => { this.counter += 1; }, 1000);
  }

  ngAfterViewInit() {
    console.log('ngAfterViewInit', 'imgValue =>', this.img);
  }

  ngOnDestroy() {
    console.log('ngOnDestroy');
    // window.clearInterval(this.counterFn);
  }

  imgError() {
    this._img = this.imageDefault;
  }

  imgLoaded() {
    console.log('log hijo');
    this.loaded.emit(this.img);
  }
}
